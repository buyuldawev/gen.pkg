export function validateLength(
  length: number,
  min = 1
): void {
  if (!Number.isInteger(length) || length < min) {
    throw new RangeError(
      `Length must be an integer greater than or equal to ${min}`
    );
  }
}

export function validateString(
  value: string,
  name: string
): void {
  if (typeof value !== "string" || value.length === 0) {
    throw new TypeError(`${name} must be a non-empty string`);
  }
}