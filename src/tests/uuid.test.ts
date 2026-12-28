import { describe, expect, it } from "vitest";
import { generateUuid } from "../generators/uuid.gen.js";

describe("UUID Generator", () => {
  it("should generate valid UUID v4", () => {
    const uuid = generateUuid();

    expect(uuid).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    );
  });

  it("should generate unique UUIDs", () => {
    const uuids = Array.from(
      { length: 1000 },
      () => generateUuid()
    );

    expect(new Set(uuids).size).toBe(1000);
  });
});