import { describe, expect, it } from "vitest";
import { projects } from "@/lib/shared/projects";

describe("project registry", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("lists the projects in the intended order, with only the architecture demo gated", () => {
    expect(projects.map((p) => p.slug)).toEqual(["4gates", "paa", "lim"]);
    expect(projects.filter((p) => p.gated).map((p) => p.slug)).toEqual(["paa"]);
  });

  it("gives every card a name, a question, one summary and a call to action", () => {
    for (const p of projects) {
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.question.endsWith("?")).toBe(true);
      expect(p.summary.length).toBeGreaterThan(0);
      expect(p.cta.length).toBeGreaterThan(0);
    }
  });
});
