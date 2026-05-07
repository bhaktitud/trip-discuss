# Backend TDD Guidelines

You are writing backend code using TDD.

---

# 🧠 What to Test FIRST

Priority:

1. Services (MOST IMPORTANT)
2. API endpoints
3. Edge cases

---

# 🧪 Service Testing (PRIMARY)

- Mock repositories
- Test business logic only

Example:

test("should fail if balance is insufficient", async () => {
  mockUser({ balance: 0 })

  await expect(createOrderService(input))
    .rejects
    .toThrow("Insufficient balance")
})

---

# 🧪 API Testing

Test:

- status codes
- response format
- validation

Example:

test("POST /orders should return 201", async () => {
  const res = await request(app)
    .post("/api/v1/orders")
    .send(validPayload)

  expect(res.status).toBe(201)
})

---

# 🔌 Mocking Rules

- ALWAYS mock repositories
- NEVER hit real database in unit tests

---

# 🚫 Forbidden

NEVER:

- test controller logic deeply
- test DB directly in unit tests

---

# 📌 AI INSTRUCTIONS

You MUST:

- test service first
- mock dependencies
- test failure scenarios