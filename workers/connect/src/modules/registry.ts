import type { Hono } from "hono";
import type { AppBindings } from "../env";
import { pendingModule } from "./pending";

export interface ConnectModule {
  // Mount prefix under the Connect Worker (e.g. "/gateway").
  prefix: string;
  // Human-readable module name.
  name: string;
  // Hono router for the module.
  router: Hono<AppBindings>;
}

// The RFT-98 Phase B module map. Prefixes are fixed by the mission spec; the
// routers are placeholders until each module is unpacked from the archive.
// Additional modules discovered in the archives get appended here.
export const modules: ConnectModule[] = [
  { prefix: "/gateway", name: "Gateway", router: pendingModule("Gateway") },
  { prefix: "/evidence", name: "Evidence", router: pendingModule("Evidence") },
  { prefix: "/interceptor", name: "Interceptor", router: pendingModule("Interceptor") },
  { prefix: "/msa", name: "MSA", router: pendingModule("MSA") },
  { prefix: "/commitment", name: "Commitment", router: pendingModule("Commitment") },
  { prefix: "/triage", name: "Triage", router: pendingModule("Triage") },
];
