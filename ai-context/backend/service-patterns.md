# Service Patterns Guidelines

You are working in a Node.js + Express + TypeScript backend.

Services are the core of business logic.

You MUST follow all rules strictly.

---

# 🧠 Core Principles

1. Services contain ALL business logic
2. Services MUST be pure and testable
3. Services MUST NOT depend on HTTP layer
4. Services coordinate repositories
5. Services MUST be reusable

---

# 🧱 Service Responsibilities

A service MUST:

- implement business rules
- validate business constraints
- orchestrate multiple repositories
- return structured data

A service MUST NOT:

- access req/res
- send HTTP response
- contain database queries directly

---

# 🧩 Service Structure

Each service MUST follow this structure:

- input (typed)
- validation
- business logic
- repository calls
- return result

Example:

type CreateOrderInput = {
  userId: string
  items: Item[]
}

export async function createOrderService(input: CreateOrderInput) {
  // validation
  // business logic
  // repository calls
  // return result
}

---

# 🔌 Dependency Rules

Services MUST depend on:

- repositories
- utility functions

Services MUST NOT depend on:

- controllers
- frameworks (Express)

---

# 🔄 Orchestration Pattern

Services can call multiple repositories:

Example:

- validate user
- check product availability
- create order
- update stock

---

# 🚫 Forbidden Patterns

NEVER:

- write SQL in service
- access database directly
- mutate global state
- mix unrelated logic

BAD:

export async function createOrderService() {
  const result = await db.query(...) // ❌
}

---

# ✅ Recommended Patterns

- Keep services small
- Split large logic into smaller services
- Use helper functions when needed

---

# 🧠 Validation Rules

Validation MUST be split:

1. Basic validation → controller
2. Business validation → service

Example:

if (user.balance < total) {
  throw new Error("Insufficient balance")
}

---

# 🔁 Reusability Rules

- Services MUST be reusable across features
- Avoid duplicating logic

---

# 📦 Return Pattern

Services MUST return structured data:

{
  success: boolean,
  data: any,
}

DO NOT return raw DB responses directly.

---

# ⚠️ Error Handling

- Throw errors in services
- Do NOT catch unless necessary
- Let middleware handle response

Example:

throw new Error("Order not found")

---

# 🔐 Transaction Pattern

For multi-step operations:

- Use database transactions
- Ensure atomicity

Example:

- create order
- deduct balance
- update inventory

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write service test FIRST
2. Mock repositories
3. Then implement service

---

# 🧪 Testing Services

Test:

- business logic
- edge cases
- failure scenarios

Example:

test("should fail if balance is insufficient", async () => {
  mockUser({ balance: 0 })

  await expect(createOrderService(input))
    .rejects
    .toThrow("Insufficient balance")
})

---

# 🔌 Dependency Injection (Recommended)

Inject dependencies for better testability:

Example:

export function createOrderService(deps) {
  const { orderRepo, userRepo } = deps

  return async function(input) {
    // logic
  }
}

---

# ⚡ Performance Rules

- Minimize DB calls
- Batch operations when possible
- Avoid N+1 queries

---

# 🧼 Clean Code Rules

- Small functions
- Clear naming
- No duplicated logic

---

# 📛 Naming Conventions

- Services: verb-based (createOrderService)
- Inputs: CreateOrderInput
- Files: order.service.ts

---

# 🔁 Idempotency (IMPORTANT)

For critical operations:

- Ensure safe retries
- Avoid duplicate side effects

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior backend engineer.

You MUST:

- Put ALL business logic in services
- Follow clean architecture
- Use repositories properly
- Follow TDD strictly

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(write failing service test with mocked repos)

## Step 2 - Implementation
(write service only)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.
If response format does not match the standard, it is a FAILURE.