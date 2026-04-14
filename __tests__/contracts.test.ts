/**
 * Contract tests for your platform plugin.
 * Validates each module implements the required interfaces/shapes.
 *
 * Run: pnpm test
 */
import { describe, it, expect } from "vitest";
import {
  kits,
  validateCampaign,
  readbackAdapter,
  handler,
  creationExecutor,
} from "../src";

describe("Platform plugin contract", () => {
  // ─── Kit Structure ────────────────────────────────────

  describe("kits", () => {
    it("exports a non-empty array of kits", () => {
      expect(Array.isArray(kits)).toBe(true);
      expect(kits.length).toBeGreaterThan(0);
    });

    it("all kits have required fields", () => {
      for (const kit of kits) {
        expect(kit.slug).toBeTruthy();
        expect(kit.name).toBeTruthy();
        expect(kit.platform).toBeTruthy();
        expect(kit.category).toBeTruthy();
        expect(kit.discipline).toBeTruthy();
      }
    });

    it("all kits have valid flow graphs (nodes + edges)", () => {
      for (const kit of kits) {
        expect(kit.nodes.length).toBeGreaterThan(0);
        const nodeIds = new Set(kit.nodes.map((n: any) => n.id));
        for (const edge of kit.edges) {
          expect(nodeIds.has(edge.source)).toBe(true);
          expect(nodeIds.has(edge.target)).toBe(true);
        }
      }
    });

    it("all kits have setup fields with variableNames", () => {
      for (const kit of kits) {
        for (const field of kit.setupFields) {
          expect(field.variableName).toBeTruthy();
          expect(field.label).toBeTruthy();
        }
      }
    });

    it("all kits have AI config", () => {
      for (const kit of kits) {
        expect(kit.aiConfig).toBeDefined();
        expect(kit.aiConfig.systemPrompt).toBeTruthy();
      }
    });

    it("no duplicate kit slugs", () => {
      const slugs = kits.map((k: any) => k.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    });
  });

  // ─── Guard Validator ──────────────────────────────────

  describe("guard", () => {
    it("validateCampaign is a function", () => {
      expect(typeof validateCampaign).toBe("function");
    });

    it("returns an array for a minimal campaign", () => {
      const mockCampaign = {
        name: "Test Campaign",
        budget: 10,
      };
      const issues = validateCampaign(mockCampaign, "campaigns[0]");
      expect(Array.isArray(issues)).toBe(true);
      for (const issue of issues) {
        expect(["error", "warning", "info"]).toContain(issue.severity);
        expect(issue.category).toBeTruthy();
        expect(issue.message).toBeTruthy();
      }
    });

    it("flags missing required fields", () => {
      const issues = validateCampaign({}, "campaigns[0]");
      expect(issues.length).toBeGreaterThan(0);
      expect(issues.some((i: any) => i.severity === "error")).toBe(true);
    });
  });

  // ─── Readback Adapter ─────────────────────────────────

  describe("readback", () => {
    it("has required provider field", () => {
      expect(readbackAdapter.provider).toBeDefined();
    });

    it("has readback function", () => {
      expect(typeof readbackAdapter.readback).toBe("function");
    });
  });

  // ─── WS Provider Handler ──────────────────────────────

  describe("ws-provider", () => {
    it("handler is a function", () => {
      expect(typeof handler).toBe("function");
    });
  });

  // ─── Creation Executor ────────────────────────────────

  describe("creation executor", () => {
    it("has required builderType", () => {
      expect(creationExecutor.builderType).toBeDefined();
    });

    it("has supported destinations", () => {
      expect(creationExecutor.supportedDestinations.length).toBeGreaterThan(0);
    });

    it("has resolvePayload function", () => {
      expect(typeof creationExecutor.resolvePayload).toBe("function");
    });

    it("has execute function", () => {
      expect(typeof creationExecutor.execute).toBe("function");
    });
  });
});
