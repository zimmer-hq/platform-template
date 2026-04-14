import type { ProviderHandler } from "@zimmer-hq/platform-sdk";

/**
 * WebSocket provider handler — handles real-time operations
 * (account listing, campaign creation, etc.) via the ws-server.
 */
export const handler: ProviderHandler = async (action, context) => {
  switch (action.type) {
    case "list_accounts":
      // Return available accounts from the platform
      return { accounts: [] };

    case "list_campaigns":
      // Return campaigns for the selected account
      return { campaigns: [] };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
};
