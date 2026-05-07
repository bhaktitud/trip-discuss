# State Management Guidelines

You are working in a React + Next.js environment.

State management MUST be simple, predictable, and minimal.

---

# 🧠 Core Principles

1. Keep state as minimal as possible
2. Avoid global state unless necessary
3. Prefer local state first
4. Derive state instead of duplicating
5. Single source of truth

---

# 🧩 State Hierarchy (IMPORTANT)

Always follow this priority:

1. Local state (useState)
2. Component composition (props)
3. Global state (Zustand)

If you skip this order, it is a FAILURE.

---

# 🏠 Local State Rules

Use local state when:
- State is only used in ONE component
- UI-related state (toggle, modal, input)

Example:

const [open, setOpen] = useState(false)

---

# 🔄 Derived State (MANDATORY)

NEVER duplicate state.

BAD:

const [items, setItems] = useState([])
const [count, setCount] = useState(0) // ❌ duplicate

GOOD:

const count = items.length

---

# 🌍 Global State (Zustand)

Use Zustand ONLY when:
- State is shared across multiple components
- State must persist across pages

---

# 🧱 Zustand Store Structure

Each store MUST:

- Be isolated per domain
- Have clear actions
- Avoid direct mutation outside store

Example:

import { create } from "zustand"

type UserState = {
  user: User | null
  setUser: (user: User) => void
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}))

---

# 🚫 Forbidden Patterns

NEVER:

- Use global state for local UI state
- Store derived values in Zustand
- Mutate state directly
- Create one big global store

BAD:

useAppStore = {
  user,
  orders,
  products,
  ui,
  loading
} // ❌ monolith

---

# ✅ Recommended Patterns

- Split stores by feature
- Keep stores small
- Use selectors

Example:

const user = useUserStore((s) => s.user)

---

# 🔌 Async State Handling

DO NOT fetch directly in components.

Use:
- custom hooks
- or store actions

Example:

const useUserStore = create((set) => ({
  user: null,
  fetchUser: async () => {
    const res = await fetch("/api/user")
    const data = await res.json()
    set({ user: data })
  }
}))

---

# 🔁 Data Flow Rules

Flow MUST be:

UI → Hook → Store/API → UI

NOT:

UI → API directly ❌

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write state behavior tests FIRST
2. Then implement store/hook
3. Then refactor

---

# 🧪 Testing State

Test:
- state changes
- actions
- edge cases

Example:

test("should set user", () => {
  const { result } = renderHook(() => useUserStore())
  
  act(() => {
    result.current.setUser({ name: "John" })
  })

  expect(result.current.user.name).toBe("John")
})

---

# 🧼 Clean State Rules

- No unused state
- No duplicated state
- No hidden side effects

---

# 📛 Naming Conventions

- Stores: use[Feature]Store
- Hooks: use[Feature]
- Actions: verb-based (setUser, fetchOrders)

---

# ⚡ Performance Rules

- Use selectors to avoid re-render
- Avoid large objects in state
- Normalize data if needed

---

# 🔐 Persistence (Optional)

If persistence is needed:

- Use Zustand middleware
- Only persist necessary data

---

# 📌 AI OUTPUT FORMAT (STRICT)

When generating state logic:

## Step 1 - Test
(write failing test)

## Step 2 - Implementation
(write minimal store/hook)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.