import { randomInt, randomUUID } from "node:crypto";
import { validateLength, validateString } from "./validate.js";

const DEFAULT_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export function randomString(
  length: number,
  alphabet = DEFAULT_ALPHABET
): string {
  validateLength(length);
  validateString(alphabet, "alphabet");

  if (new Set(alphabet).size !== alphabet.length) {
    throw new Error("Alphabet must contain unique characters");
  }

  if (alphabet.length < 2) {
    throw new Error("Alphabet must contain at least 2 characters");
  }

  let result = "";

  for (let i = 0; i < length; i++) {
    result += alphabet[randomInt(alphabet.length)];
  }

  return result;
}

export function randomNumeric(length: number): string {
  validateLength(length);

  let result = "";

  for (let i = 0; i < length; i++) {
    result += randomInt(10).toString();
  }

  return result;
}

export function randomUuid(): string {
  return randomUUID();
}