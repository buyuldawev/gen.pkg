import { describe, expect, it } from "vitest";
import { generateNumeric } from "../generators/numeric.gen.js";

describe("Numeric Generator", () => {
  it("should generate numeric string", () => {
    const value = generateNumeric(8);

    expect(value).toMatch(/^\d{8}$/);
  });

  it("should preserve leading zeros", () => {
    const value = generateNumeric(10);

    expect(value).toHaveLength(10);
  });

  it("should throw error for invalid length", () => {
    expect(() => generateNumeric(0)).toThrow();
    expect(() => generateNumeric(-1)).toThrow();
    expect(() => generateNumeric(1.5)).toThrow();
  });
});