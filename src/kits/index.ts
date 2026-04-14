import type { ActionKit } from "@zimmer-hq/platform-sdk";
import { pos, node, edge } from "@zimmer-hq/platform-sdk";

/**
 * Example kit — replace with your real kit definitions.
 *
 * Each kit defines a flow graph (nodes + edges) that represents
 * an action journey template for this platform.
 */
const exampleKit: ActionKit = {
  slug: "CHANGEME_example",
  name: "CHANGEME Example Campaign",
  platform: "CHANGEME",
  category: "awareness",
  discipline: "paid_media",
  description: "Example kit — replace with your real implementation.",
  nodes: [
    node("trigger", "trigger", { label: "Start" }, pos(0, 0)),
    node("action", "platform_action", { label: "Create Campaign" }, pos(0, 200)),
  ],
  edges: [
    edge("trigger", "action"),
  ],
  setupFields: [
    {
      variableName: "campaign_name",
      label: "Campaign Name",
      type: "text",
      required: true,
    },
  ],
  aiConfig: {
    systemPrompt: "You are helping create a campaign on the CHANGEME platform.",
  },
};

export const kits: ActionKit[] = [exampleKit];
