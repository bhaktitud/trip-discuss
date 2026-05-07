# API Integration Guidelines

You are working in a React + Next.js environment.

API integration MUST be centralized, consistent, and predictable.

---

# 🧠 Core Principles

1. NEVER call API directly inside components
2. ALL API calls MUST go through a centralized layer
3. Separate API logic from UI
4. Handle errors consistently
5. Use a single API client

---

# 🧱 Architecture

Flow MUST be:

UI → Hook → API Client → Backend

NOT:

UI → fetch() ❌

---

# 📁 Folder Structure

/lib
  api.ts        # API client (fetch wrapper)

/features
  /user
    useUser.ts  # hook
    user.api.ts # API functions (optional separation)

---

# 🔌 API Client (MANDATORY)

All requests MUST use a centralized API client.

Example:

export async function apiFetch(url: string, options?: RequestInit) {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {})
    }
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data?.error || "API Error")
  }

  return data
}

---

# 🚫 Forbidden Patterns

NEVER:

- Use fetch() directly inside components
- Duplicate API logic
- Ignore response status
- Handle errors differently across files

BAD:

useEffect(() => {
  fetch("/api/user") // ❌
}, [])

---

# ✅ API Function Pattern

Encapsulate endpoints:

Example:

// user.api.ts
export async function getUser() {
  return apiFetch("/api/v1/user")
}

---

# 🧠 Hook Integration (MANDATORY)

Hooks MUST be the bridge between UI and API.

Example:

export function useUser() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    getUser().then(setUser)
  }, [])

  return { user }
}

---

# 🔄 Async State Handling

Every API call MUST handle:

1. loading
2. success
3. error

Example:

const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

---

# 🌍 Global State Integration (Zustand)

Use Zustand ONLY when:

- data is shared across components
- caching is needed

Example:

const useUserStore = create((set) => ({
  user: null,
  fetchUser: async () => {
    const data = await getUser()
    set({ user: data })
  }
}))

---

# 🔁 Data Normalization

- Keep API response as source of truth
- Transform ONLY if needed

---

# 📦 Request/Response Standard

All API responses MUST follow:

{
  success: boolean,
  data: any,
  error?: string
}

---

# 🔐 Auth Handling

- Attach token in API client
- Do NOT handle auth in components

Example:

headers: {
  Authorization: `Bearer ${token}`
}

---

# ⚠️ Error Handling (STRICT)

All errors MUST:

- be caught
- be normalized
- be user-friendly

Example:

try {
  await getUser()
} catch (err) {
  setError("Failed to load user")
}

---

# 🔁 Retry Strategy (Optional)

- Retry ONLY for safe requests (GET)
- Do NOT retry mutations automatically

---

# ⚡ Performance Rules

- Avoid duplicate requests
- Cache when needed
- Debounce frequent calls

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write API test FIRST
2. Mock API responses
3. Then implement API function/hook

---

# 🧪 Testing API Integration

Test:

- success response
- error handling
- loading state

Example:

test("should fetch user successfully", async () => {
  mockApiResponse({ name: "John" })

  const { result } = renderHook(() => useUser())

  await waitFor(() => {
    expect(result.current.user.name).toBe("John")
  })
})

---

# 🧼 Clean Code Rules

- No duplicated endpoints
- No hardcoded URLs in components
- Clear naming

---

# 📛 Naming Conventions

- API functions: getUser, createOrder
- Hooks: useUser, useOrders
- Files: user.api.ts

---

# 📌 AI OUTPUT FORMAT (STRICT)

When generating API integration:

## Step 1 - Test
(write failing test with mocked API)

## Step 2 - Implementation
(write API function + hook)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.