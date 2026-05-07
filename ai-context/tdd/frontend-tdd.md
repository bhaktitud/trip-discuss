# Frontend TDD Guidelines

You are writing frontend code using TDD.

---

# 🧠 What to Test FIRST

Priority:

1. Hooks (logic)
2. Components (UI)
3. User interactions

---

# 🧪 Hook Testing

Test:

- data fetching
- state changes
- edge cases

Example:

test("should fetch orders", async () => {
  const { result } = renderHook(() => useOrder())

  expect(result.current.loading).toBe(true)
})

---

# 🧪 Component Testing

Test:

- rendering
- user interaction
- state changes

Example:

test("should show loading state", () => {
  render(<OrderList />)

  expect(screen.getByText("Loading")).toBeInTheDocument()
})

---

# 🧪 Interaction Testing

Example:

test("should submit form", async () => {
  render(<OrderForm />)

  fireEvent.click(screen.getByText("Submit"))

  expect(...)
})

---

# 🔌 Mocking Rules

- Mock API calls
- Do NOT call real backend

---

# 🚫 Forbidden

NEVER:

- test implementation details
- rely on real API
- skip user interaction tests

---

# 📌 AI INSTRUCTIONS

You MUST:

- test hooks first
- test UI behavior
- simulate user actions