import { describe, expect, it } from "vitest";
import { getPortfolioCategoryKey, getPortfolioCategoryLabel } from "./portfolioCategories";

describe("portfolio category normalization", () => {
  it("keeps design variants in the canonical Design tab", () => {
    expect(getPortfolioCategoryLabel("DESIGN")).toBe("Design");
    expect(getPortfolioCategoryLabel(" design ")).toBe("Design");
    expect(getPortfolioCategoryKey("DESIGN")).toBe(getPortfolioCategoryKey("Design"));
  });

  it("keeps motion variants in the canonical Motion Design tab", () => {
    expect(getPortfolioCategoryLabel("motion")).toBe("Motion Design");
    expect(getPortfolioCategoryLabel(" motion design ")).toBe("Motion Design");
    expect(getPortfolioCategoryKey("motion")).toBe(getPortfolioCategoryKey("Motion Design"));
  });
});
