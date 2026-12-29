# @buyuldawev/gen

<p align="center">
  <strong>A lightweight and secure universal generator for JavaScript and TypeScript.</strong>
</p>

<p align="center">
  Generate unique IDs, UUIDs, numeric identifiers, card numbers, and custom identifiers with ease.
</p>

[![npm version](https://img.shields.io/npm/v/@buyuldawevv/gen?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/gen)
[![npm downloads](https://img.shields.io/npm/dm/@buyuldawevv/gen?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/gen)
[![License](https://img.shields.io/npm/l/@buyuldawevv/gen?color=green)](https://github.com/buyuldawev/gen.pkg/blob/main/LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev/gen.pkg)

---

## Features

- **Unique ID Generation** — Generate random alphanumeric identifiers.
- **UUID Generation** — Generate UUID v4 identifiers.
- **Numeric Generation** — Generate random numeric strings.
- **Card Generation** — Generate formatted numeric card identifiers.
- **Custom Generation** — Create identifiers with custom alphabets, prefixes, and suffixes.
- **Entity Generation** — Generate predefined IDs for users, wallets, orders, and transactions.
- **Secure Randomness** — Uses Node.js `crypto` APIs instead of `Math.random()`.
- **TypeScript Support** — Built-in TypeScript type declarations.
- **Lightweight** — Simple API with minimal dependencies.

## Installation

Using pnpm:

```bash
pnpm add @buyuldawevv/gen
```

Using npm:

```bash
npm install @buyuldawevv/gen
```

Using yarn:

```bash
yarn add @buyuldawevv/gen
```

## Quick Start

```ts
import { gen } from "@buyuldawevv/gen";

// Generate a unique ID
const id = gen.id();

// Generate a UUID
const uuid = gen.uuid();

// Generate a numeric ID
const numeric = gen.numeric(8);

// Generate a card number
const card = gen.card();

// Generate a custom ID
const custom = gen.custom({
  prefix: "USER",
  length: 12
});

console.log({ id, uuid, numeric, card, custom });
```

## API Reference

### 1. ID Generator

Generate random alphanumeric identifiers.

```ts
gen.id();

gen.id({
  length: 20,
  prefix: "USER",
  suffix: "APP",
  separator: "-"
});
```

**Options**

| Option | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `16` | ID length |
| `prefix` | `string` | `undefined` | ID prefix |
| `suffix` | `string` | `undefined` | ID suffix |
| `separator` | `string` | `"-"` | Separator |

**Example output:**

```text
a8K2mP9xL4qR7vW1
USER-a8K2mP9xL4qR7vW1-APP
```

### 2. UUID Generator

Generate universally unique identifiers using UUID v4.

```ts
const uuid = gen.uuid();
```

**Example output:**

```text
550e8400-e29b-41d4-a716-446655440000
```

### 3. Numeric Generator

Generate random numeric strings.

```ts
gen.numeric(8);
gen.numeric(12);
gen.numeric(16);
```

**Example output:**

```text
82910283
```

Returns a string to preserve leading zeros.

### 4. Card Generator

Generate formatted numeric card identifiers.

```ts
gen.card();

gen.card({
  length: 16,
  separator: " ",
  groupSize: 4,
  prefix: "CARD"
});
```

**Options**

| Option | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `16` | Number length |
| `separator` | `string` | `" "` | Group separator |
| `groupSize` | `number` | `4` | Digits per group |
| `prefix` | `string` | `""` | Card prefix |

**Example output:**

```text
4829 1028 3947 1028

CARD 4829 1028 3947 1028
```

### 5. Custom Generator

Generate identifiers with custom configurations.

```ts
gen.custom({
  length: 12,
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  prefix: "USR",
  suffix: "APP",
  separator: "-"
});
```

**Options**

| Option | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `12` | Generated value length |
| `alphabet` | `string` | `A-Z, a-z, 0-9` | Allowed characters |
| `prefix` | `string` | `undefined` | Prefix |
| `suffix` | `string` | `undefined` | Suffix |
| `separator` | `string` | `"-"` | Separator |

**Example output:**

```text
USR-A8K2M9X4L7Q1-APP
```

### 6. Entity Generator

Generate predefined identifiers for common application entities.

```ts
// User ID
gen.entity.user();

// Wallet ID
gen.entity.wallet();

// Order ID
gen.entity.order();

// Transaction ID
gen.entity.transaction();
```

**Example output:**

```text
USR-a8K2mP9xL4qR7vW1
WLT-b9K3mP8xL5qR2vW1
ORD-c7K4mP2xL8qR3vW1
TXN-d6K5mP1xL9qR4vW1...
```

## Usage Examples

### User ID

```ts
import { gen } from "@buyuldawevv/gen";

const user = {
  id: gen.entity.user(),
  name: "John Doe"
};
```

### Wallet ID

```ts
const wallet = {
  id: gen.entity.wallet(),
  balance: 0
};
```

### Transaction ID

```ts
const transaction = {
  id: gen.entity.transaction(),
  amount: 100000,
  status: "pending"
};
```

## Security

`@buyuldawevv/gen` uses Node.js cryptographic random generation APIs.

- `crypto.randomInt()`
- `crypto.randomUUID()`

Generated values are suitable for general-purpose identifiers and random tokens.

**Important security notes:**

- Random IDs are not guaranteed to be collision-free.
- Use database unique indexes to enforce uniqueness.
- Handle duplicate-key errors where necessary.
- Generated card numbers are identifiers, not real payment card numbers.
- This package does not generate valid bank card credentials.

## Requirements

- Node.js 20 or later.
- JavaScript or TypeScript project.

## Author

[![GitHub](https://img.shields.io/badge/GitHub-buyuldawev-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev)
[![npm](https://img.shields.io/badge/npm-%40buyuldawevv-green?logo=npm&logoColor=white)](https://www.npmjs.com/~buyuldawevv)
[![License](https://img.shields.io/npm/l/@buyuldawevv/gen?color=green&logo=opensourceinitiative&logoColor=white)](LICENSE)

---

<div align="center">

**Simple logging. Clear output. Better development.**

</div>