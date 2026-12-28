import { randomNumeric } from "../core/random.js";

export interface CardOptions {
  length?: number;
  separator?: string;
  groupSize?: number;
  prefix?: string;
}

export function generateCard(
  options: CardOptions = {}
): string {
  const {
    length = 16,
    separator = " ",
    groupSize = 4,
    prefix = ""
  } = options;

  if (!Number.isInteger(groupSize) || groupSize < 1) {
    throw new RangeError("groupSize must be a positive integer");
  }

  const number = randomNumeric(length);

  const groups = number.match(
    new RegExp(`.{1,${groupSize}}`, "g")
  ) ?? [];

  return prefix
    ? `${prefix}${separator}${groups.join(separator)}`
    : groups.join(separator);
}