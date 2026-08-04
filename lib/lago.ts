// Optional direct Lago billing integration (RFT-159).
//
// The primary provisioning path is the n8n workflow (see lib/provisioning.ts),
// which owns tenant + invoice creation. When a deployment additionally supplies
// `LAGO_API_KEY`, this module registers the customer + subscription directly in
// Lago so an invoice is generated for the selected yearly plan. It is fully
// optional: with no key configured every function reports `configured: false`
// and the funnel falls back to the n8n path without error.

const DEFAULT_LAGO_API_URL = "https://lago.fynygryfgroup.com"

export interface LagoCustomer {
  externalId: string
  name: string
  email: string
}

export interface LagoResult {
  configured: boolean
  ok?: boolean
  customerId?: string
  subscriptionId?: string
  error?: string
}

function lagoConfig(): { url: string; key: string } | null {
  const key = process.env.LAGO_API_KEY
  if (!key) return null
  const url = (process.env.LAGO_API_URL || DEFAULT_LAGO_API_URL).replace(/\/+$/, "")
  return { url, key }
}

async function lagoFetch(
  cfg: { url: string; key: string },
  path: string,
  body: Record<string, unknown>
): Promise<Response> {
  return fetch(`${cfg.url}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.key}`,
    },
    body: JSON.stringify(body),
  })
}

/**
 * Register (or upsert) the customer and start a subscription on the given plan.
 * Lago generates the invoice asynchronously off the subscription.
 */
export async function createLagoSubscription(
  planCode: string,
  customer: LagoCustomer
): Promise<LagoResult> {
  const cfg = lagoConfig()
  if (!cfg) return { configured: false }

  try {
    const customerRes = await lagoFetch(cfg, "/api/v1/customers", {
      customer: {
        external_id: customer.externalId,
        name: customer.name,
        email: customer.email,
      },
    })
    if (!customerRes.ok) {
      return { configured: true, ok: false, error: `customer:${customerRes.status}` }
    }

    const subExternalId = `${customer.externalId}-${planCode}`
    const subRes = await lagoFetch(cfg, "/api/v1/subscriptions", {
      subscription: {
        external_customer_id: customer.externalId,
        plan_code: planCode,
        external_id: subExternalId,
      },
    })
    if (!subRes.ok) {
      return {
        configured: true,
        ok: false,
        customerId: customer.externalId,
        error: `subscription:${subRes.status}`,
      }
    }

    return {
      configured: true,
      ok: true,
      customerId: customer.externalId,
      subscriptionId: subExternalId,
    }
  } catch (err) {
    return { configured: true, ok: false, error: err instanceof Error ? err.message : "network" }
  }
}
