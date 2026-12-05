import { AwsClient } from "aws4fetch";
import { runGapCheck } from "./gap";

interface Env {
  DB: D1Database;
  REPLICATION_AUTH_TOKEN: string;
  R2_BACKUP_ALPHA_ACCESS_KEY_ID: string;
  R2_BACKUP_ALPHA_SECRET_ACCESS_KEY: string;
  B2_OFFSITE_ENDPOINT: string;
  B2_OFFSITE_BUCKET: string;
  B2_OFFSITE_KEY_ID: string;
  B2_OFFSITE_APPLICATION_KEY: string;
  /** CIVITAS LLC token that can list D1 and query the tenant D1s (gap check). */
  CF_API_TOKEN?: string;
  CF_ACCOUNT_ID: string;
  /** ntfy topic shared with rtfct-watchdog: alerts land on Anthony's phone. */
  NTFY_TOPIC?: string;
  /** Records younger than this are still in flight and not yet a gap. */
  GAP_GRACE_MINUTES?: string;
}

interface ReplicationPayload {
  record_id: string;
  customer_id: string;
  vault_anchor: string;
  epoch_timestamp: number;
  artifact_type: string;
  data: Record<string, unknown>;
}

const CF_ALPHA_ACCOUNT_ID = "01032b00174191cded5367bf84276922";
const CF_ALPHA_R2_ENDPOINT = `https://${CF_ALPHA_ACCOUNT_ID}.r2.cloudflarestorage.com`;
const CF_ALPHA_BUCKET = "bur2-civitascity-v1";

const MAX_BATCH = 100;

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

function generateId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function putToR2Alpha(
  env: Env,
  key: string,
  body: string
): Promise<boolean> {
  const client = new AwsClient({
    accessKeyId: env.R2_BACKUP_ALPHA_ACCESS_KEY_ID,
    secretAccessKey: env.R2_BACKUP_ALPHA_SECRET_ACCESS_KEY,
    service: "s3",
    region: "auto",
  });

  const url = `${CF_ALPHA_R2_ENDPOINT}/${CF_ALPHA_BUCKET}/${key}`;
  const response = await client.fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body,
  });

  return response.ok;
}

/** B2 signs per region; it is part of the S3 endpoint host (s3.<region>.backblazeb2.com). */
export function b2Region(endpoint: string): string {
  return /s3\.([a-z0-9-]+)\.backblazeb2\.com/.exec(endpoint)?.[1] ?? "us-west-004";
}

async function putToB2Offsite(
  env: Env,
  key: string,
  body: string
): Promise<boolean> {
  const client = new AwsClient({
    accessKeyId: env.B2_OFFSITE_KEY_ID,
    secretAccessKey: env.B2_OFFSITE_APPLICATION_KEY,
    service: "s3",
    region: b2Region(env.B2_OFFSITE_ENDPOINT),
  });

  const url = `${env.B2_OFFSITE_ENDPOINT}/${env.B2_OFFSITE_BUCKET}/${key}`;
  const response = await client.fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body,
  });

  return response.ok;
}

async function logReplicationStatus(
  db: D1Database,
  replicationId: string,
  recordId: string,
  customerId: string,
  mirrorCfAlpha: boolean,
  mirrorB2Offsite: boolean,
  cfAlphaKey: string | null,
  b2OffsiteKey: string | null,
  errorMessage: string | null
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO replication_status (
        replication_id, record_id, customer_id,
        mirror_cf_alpha, mirror_b2_offsite,
        cf_alpha_key, b2_offsite_key,
        error_message, replicated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      replicationId,
      recordId,
      customerId,
      mirrorCfAlpha ? 1 : 0,
      mirrorB2Offsite ? 1 : 0,
      cfAlphaKey,
      b2OffsiteKey,
      errorMessage,
      Math.floor(Date.now() / 1000)
    )
    .run();
}


type Outcome = { status: number; body: Record<string, unknown> };

const jsonResponse = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

async function replicateOne(env: Env, payload: ReplicationPayload): Promise<Outcome> {
    if (!payload || typeof payload !== 'object' || !payload.record_id || !payload.customer_id) {
      return { status: 400, body: { error: "record_id and customer_id required" } };
    }

    if (!ID_PATTERN.test(payload.record_id) || !ID_PATTERN.test(payload.customer_id)) {
      return { status: 400, body: { error: "record_id and customer_id must be alphanumeric with hyphens/underscores" } };
    }
    const replicationId = `repl-${generateId()}`;
    const objectKey = `records/${payload.customer_id}/${payload.record_id}.json`;
    const serialized = JSON.stringify(payload);

    const errors: string[] = [];
    let cfAlphaOk = false;
    let b2OffsiteOk = false;

    try {
      cfAlphaOk = await putToR2Alpha(env, objectKey, serialized);
      if (!cfAlphaOk) errors.push("CF Alpha R2: PUT returned non-2xx");
    } catch (e) {
      errors.push(`CF Alpha R2: ${e instanceof Error ? e.message : String(e)}`);
    }

    try {
      b2OffsiteOk = await putToB2Offsite(env, objectKey, serialized);
      if (!b2OffsiteOk) errors.push("B2 Offsite: PUT returned non-2xx");
    } catch (e) {
      errors.push(`B2 Offsite: ${e instanceof Error ? e.message : String(e)}`);
    }

    try {
      await logReplicationStatus(
        env.DB,
        replicationId,
        payload.record_id,
        payload.customer_id,
        cfAlphaOk,
        b2OffsiteOk,
        cfAlphaOk ? objectKey : null,
        b2OffsiteOk ? objectKey : null,
        errors.length > 0 ? errors.join("; ") : null
      );
    } catch (e) {
      errors.push(`D1 log: ${e instanceof Error ? e.message : String(e)}`);
    }

    const status = cfAlphaOk && b2OffsiteOk ? 200 : (cfAlphaOk || b2OffsiteOk ? 207 : 502);
    return { status, body: {
        replication_id: replicationId,
        record_id: payload.record_id,
        mirror_cf_alpha: cfAlphaOk ? 1 : 0,
        mirror_b2_offsite: b2OffsiteOk ? 1 : 0,
        object_key: objectKey,
        errors: errors.length > 0 ? errors : undefined,
      } };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") return jsonResponse({ error: "POST required" }, 405);

    const authHeader = request.headers.get("Authorization");
    if (!env.REPLICATION_AUTH_TOKEN || !authHeader || authHeader !== `Bearer ${env.REPLICATION_AUTH_TOKEN}`) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    let parsed: unknown;
    try {
      parsed = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON" }, 400);
    }

    const path = new URL(request.url).pathname;
    if (path === "/batch") {
      const records = (parsed as { records?: unknown })?.records;
      if (!Array.isArray(records) || records.length === 0 || records.length > MAX_BATCH) {
        return jsonResponse({ error: `records must be an array of 1-${MAX_BATCH}` }, 400);
      }
      const results: Outcome[] = [];
      for (const r of records) results.push(await replicateOne(env, r as ReplicationPayload));
      const ok = results.filter((r) => r.status === 200).length;
      return jsonResponse({ ok, failed: results.length - ok, results: results.map((r) => r.body) }, ok === results.length ? 200 : 207);
    }

    const out = await replicateOne(env, parsed as ReplicationPayload);
    return jsonResponse(out.body, out.status);
  },

  async scheduled(_c: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(runGapCheck(env));
  },
};
