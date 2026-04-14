import type { GuardIssue } from "@zimmer-hq/platform-sdk";

/**
 * Campaign validator — checks a campaign spec for issues before execution.
 *
 * Return an array of GuardIssue objects. Empty array = valid.
 */
export function validateCampaign(campaign: any, path: string): GuardIssue[] {
  const issues: GuardIssue[] = [];

  if (!campaign.name) {
    issues.push({
      severity: "error",
      category: "required_field",
      message: `${path}.name is required`,
    });
  }

  if (campaign.budget != null && campaign.budget <= 0) {
    issues.push({
      severity: "error",
      category: "invalid_value",
      message: `${path}.budget must be positive`,
    });
  }

  return issues;
}
