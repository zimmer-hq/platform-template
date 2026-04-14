import type { PluginManifest } from "@zimmer-hq/platform-sdk";
import { kits } from "./kits";

/**
 * Plugin manifest — pure data, web-safe.
 *
 * RULES:
 *  - No Node.js builtins (fs, path, crypto, etc.)
 *  - No @zimmer-hq/db or runtime-only dependencies
 *  - No side effects at module scope
 */
export const manifest: PluginManifest = {
  id: "CHANGEME",
  label: "CHANGEME Platform",
  configNamespace: "CHANGEME",
  pluginVersion: "0.1.0",
  pluginApiVersion: "1",
  supportedHostRange: ">=0.0.1",

  kits,
  validators: {
    // destination_key: validatorFunction,
  },
  capabilities: {
    platforms: [],
    destinations: [],
  },
  operations: [],
  compatibility: {
    goodKpis: {},
    badKpis: {},
  },
  setupFields: [],
  fieldLoaders: {},
};
