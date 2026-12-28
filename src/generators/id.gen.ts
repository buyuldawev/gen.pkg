import { randomString } from "../core/random.js";

export interface IdOptions {
  length?: number;
  prefix?: string;
  separator?: string;
}

export function generateId(options: IdOptions = {}): string {
  const {
    length = 16,
    prefix,
    separator = "-"
  } = options;

  const id = randomString(length);

  return prefix
    ? `${prefix}${separator}${id}`
    : id;
}