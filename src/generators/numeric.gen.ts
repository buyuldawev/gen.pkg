import { randomNumeric } from "../core/random.js";

export function generateNumeric(length = 8): string {
  return randomNumeric(length);
}