export interface Env {
  // Shared sovereign core database (rtfct-core).
  DB: D1Database;

  // Tenant vault buckets.
  VAULT_COMMUNITY: R2Bucket;
  VAULT_FORENSIC: R2Bucket;
  VAULT_INTERCEPTOR: R2Bucket;

  // Source archive vault holding the 11 audited module zips.
  CORE_ARCHIVE: R2Bucket;

  // Identifier emitted on every response (X-RTFCT-Sovereign-Node).
  SOVEREIGN_NODE: string;
}

// Hono generics for this Worker: `c.env` is typed as Env.
export type AppBindings = { Bindings: Env };
