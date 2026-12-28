import { generateId } from "./generators/id.gen.js";
import { generateUuid } from "./generators/uuid.gen.js";
import { generateNumeric } from "./generators/numeric.gen.js";
import { generateCard } from "./generators/card.gen.js";
import { generateCustom } from "./generators/custom.gen.js";

import {
  generateUserId,
  generateWalletId,
  generateOrderId,
  generateTransactionId
} from "./generators/entity.gen.js";

export * from "./generators/id.gen.js";
export * from "./generators/card.gen.js";
export * from "./generators/custom.gen.js";

export const gen = {
  id: generateId,
  uuid: generateUuid,
  numeric: generateNumeric,
  card: generateCard,
  custom: generateCustom,

  user: generateUserId,
  wallet: generateWalletId,
  order: generateOrderId,
  transaction: generateTransactionId
};