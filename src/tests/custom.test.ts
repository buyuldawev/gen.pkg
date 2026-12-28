import { describe, expect, it } from "vitest";
import { generateCustom } from "../generators/custom.gen.js";

describe("Custom Generator", () => {
  it("should generate custom ID", () => {
    const id = generateCustom({
      prefix: "USR",
      length: 12
    });

    expect(id).toMatch(/^USR-[A-Za-z0-9]{12}$/);
  });

  it("should generate ID with suffix", () => {
    const id = generateCustom({
      suffix: "END"
    });

    expect(id.endsWith("-END")).toBe(true);
  });

  it("should support custom alphabet", () => {
    const id = generateCustom({
      length: 20,
      alphabet: "0123456789"
    });

    expect(id).toMatch(/^\d{20}$/);
  });
});