import { describe, expect, it } from "vitest";
import { generateId } from "../generators/id.gen.js";

describe("ID Generator", () => {
  it("should generate an ID", () => {
    const id = generateId();

    expect(id).toBeTypeOf("string");
    expect(id).toHaveLength(16);
  });

  it("should generate ID with prefix", () => {
    const id = generateId({
      prefix: "USER"
    });

    expect(id.startsWith("USER-")).toBe(true);
  });

  it("should generate ID with custom length", () => {
    const id = generateId({
      length: 32
    });

    expect(id).toHaveLength(32);
  });

  it("should generate unique IDs", () => {
    const ids = Array.from(
      { length: 1000 },
      () => generateId()
    );

    expect(new Set(ids).size).toBe(1000);
  });
});