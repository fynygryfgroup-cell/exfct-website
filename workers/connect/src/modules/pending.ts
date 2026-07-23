import { Hono } from "hono";
import type { AppBindings } from "../env";

// Builds a placeholder router for a Connect module whose real implementation
// still lives in a Phase A archive. Once the module is unpacked from
// rtfct-core-archive (RFT-98 Phase B), replace the router this returns with the
// integrated implementation and keep the same mount prefix in the registry.
export function pendingModule(name: string): Hono<AppBindings> {
  const app = new Hono<AppBindings>();

  // Per-module liveness — confirms the mount is wired even before integration.
  app.get("/health", (c) =>
    c.json({ module: name, status: "mounted", integrated: false })
  );

  // Everything else is not yet integrated.
  app.all("*", (c) =>
    c.json(
      {
        module: name,
        error: "not_integrated",
        detail: `The ${name} module has not been unpacked from rtfct-core-archive yet (RFT-98 Phase B).`,
      },
      501
    )
  );

  return app;
}
