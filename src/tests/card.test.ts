import { describe, expect, it } from "vitest";
import { generateCard } from "../generators/card.gen.js";

describe("Card Generator", () => {
  it("should generate 16-digit card number", () => {
    const card = generateCard();

    expect(card.replaceAll(" ", "")).toMatch(/^\d{16}$/);
  });

  it("should format card number", () => {
    const card = generateCard({
      length: 16,
      separator: " ",
      groupSize: 4
    });

    expect(card).toMatch(/^\d{4} \d{4} \d{4} \d{4}$/);
  });

  it("should generate card with prefix", () => {
    const card = generateCard({
      prefix: "CARD"
    });

    expect(card.startsWith("CARD ")).toBe(true);
  });

  it("should reject invalid group size", () => {
    expect(() => generateCard({
      groupSize: 0
    })).toThrow();
  });
});