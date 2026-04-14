import type { CreationExecutor } from "@zimmer-hq/platform-sdk";

/**
 * Creation executor — resolves campaign payloads and executes them
 * against the platform API.
 */
export const creationExecutor: CreationExecutor = {
  builderType: "CHANGEME",
  supportedDestinations: ["CHANGEME_destination"],

  async resolvePayload(campaign, context) {
    // Transform the campaign spec into the platform's API payload format
    return {
      name: campaign.name,
      // Add platform-specific fields here
    };
  },

  async execute(payload, context) {
    // Call the platform API to create the campaign
    // const result = await platformApi.createCampaign(payload);
    return {
      success: true,
      externalId: "placeholder",
      message: "Campaign created (stub)",
    };
  },
};
