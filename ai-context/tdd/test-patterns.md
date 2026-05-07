# Test Patterns

Tests MUST be clear, readable, and structured.

---

# 🧠 Core Principles

1. Tests MUST describe behavior
2. Tests MUST be readable like documentation
3. One test = one behavior

---

# 🧩 Test Structure

Use AAA pattern:

- Arrange
- Act
- Assert

---

# ✅ Example

test("should create order successfully", async () => {
  // Arrange
  const input = { userId: "1", items: [] }

  // Act
  const result = await createOrderService(input)

  // Assert
  expect(result.id).toBeDefined()
})

---

# 🔴 Failure Test Example

test("should fail if userId is missing", async () => {
  await expect(createOrderService({}))
    .rejects
    .toThrow("Invalid user")
})

---

# ⚠️ Edge Case Example

test("should handle empty items array", async () => {
  const result = await createOrderService({
    userId: "1",
    items: []
  })

  expect(result).toBeDefined()
})

---

# 🧼 Clean Test Rules

- No duplicated setup
- Use helper functions
- Keep tests small

---

# 🚫 Forbidden Patterns

NEVER:

- Write vague test names
- Test multiple behaviors in one test
- Use unclear assertions

BAD:

test("should work") ❌

---

# 📛 Naming Convention

Pattern:

should_<expected_behavior>_when_<condition>

Example:

should_throw_error_when_user_not_found