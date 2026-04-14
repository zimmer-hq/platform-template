import type { PlatformReadbackAdapter } from "@zimmer-hq/platform-sdk";

/**
 * Readback adapter — fetches campaign performance data from the platform.
 */
export const readbackAdapter: PlatformReadbackAdapter = {
  provider: "CHANGEME",

  async readback(params, context) {
    // Fetch performance metrics from the platform API
    // const metrics = await platformApi.getMetrics(params.externalId);
    return {
      impressions: 0,
      clicks: 0,
      spend: 0,
      // Add platform-specific metrics
    };
  },
};
