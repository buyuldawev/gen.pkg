import { randomString } from "../core/random.js";

export interface CustomOptions {
  length?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  alphabet?: string;
}

export function generateCustom(
  options: CustomOptions = {}
): string {
  const {
    length = 12,
    prefix = "",
    suffix = "",
    separator = "-",
    alphabet
  } = options;

  const value = randomString(length, alphabet);

  return [
    prefix,
    value,
    suffix
  ].filter(Boolean).join(separator);
}