import { generateId } from "./id.gen.js";

export function generateUserId(): string {
  return generateId({
    prefix: "USR",
    length: 16
  });
}

export function generateWalletId(): string {
  return generateId({
    prefix: "WLT",
    length: 16
  });
}

export function generateOrderId(): string {
  return generateId({
    prefix: "ORD",
    length: 16
  });
}

export function generateTransactionId(): string {
  return generateId({
    prefix: "TXN",
    length: 20
  });
}