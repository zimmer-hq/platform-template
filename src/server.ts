import type { PluginServer } from "@zimmer-hq/platform-sdk";
import { handler } from "./ws-provider";
import { creationExecutor } from "./executor";
import { readbackAdapter } from "./readback";

/**
 * Plugin server — Node.js runtime, worker-only.
 *
 * MAY import Node.js builtins and heavy SDKs.
 * MUST NOT import @zimmer-hq/db or prisma directly.
 */
export const server: PluginServer = {
  handler,
  creationExecutor,
  readbackAdapter,
};
