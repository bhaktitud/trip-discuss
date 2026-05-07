# Frontend Component Guidelines

You are working in a React + Next.js environment.

Follow ALL rules strictly.

---

# 🧱 Component Principles

1. Components MUST be reusable
2. Components MUST be small and focused
3. One component = one responsibility
4. Do NOT mix UI and business logic
5. Prefer composition over inheritance

---

# 🧩 Component Structure

Each component MUST follow this structure:

- UI (JSX)
- Props typing
- No side effects unless necessary

Example:

type Props = {
  title: string
}

export function Card({ title }: Props) {
  return <div>{title}</div>
}

---

# 🚫 Forbidden Patterns

NEVER:

- Fetch data directly inside UI components
- Call APIs inside components (use hooks/services)
- Write complex logic inside JSX
- Use `any` in TypeScript
- Mutate props
- Use inline styles (unless trivial)

BAD:

export function User() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch("/api/user") // ❌
  }, [])
}

---

# ✅ Recommended Patterns

- Use custom hooks for logic
- Keep components presentational
- Extract logic to hooks/services

GOOD:

export function User() {
  const { user } = useUser()
  return <div>{user.name}</div>
}

---

# 🧠 Hooks Rules

- Hooks MUST start with "use"
- Hooks handle:
  - data fetching
  - state
  - side effects

Example:

function useUser() {
  // logic here
}

---

# 🧱 Folder Structure

Use this structure:

/components
  /ui
    Button.tsx
    Card.tsx

  /features
    /order
      OrderCard.tsx
      OrderList.tsx

---

# 🎨 Styling Rules

- Use Tailwind CSS
- Avoid inline styles
- Prefer utility classes

---

# 🔌 Props Design

- Props MUST be typed
- Avoid too many props
- Use object props for complex data

BAD:

<Button a b c d />

GOOD:

<Button config={{ size: "lg", variant: "primary" }} />

---

# 🔁 Reusability Rules

Before creating a component:

1. Check if similar component exists
2. If yes → extend it
3. If no → create generic version first

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD when creating components:

1. Write test FIRST
2. Test behavior, not implementation
3. Then write minimal component

---

# 🧪 Testing Guidelines

Framework:
- Jest
- React Testing Library

Rules:

- Use `render`
- Use `screen.getBy...`
- Test what user sees

Example:

test("should render title", () => {
  render(<Card title="Hello" />)
  expect(screen.getByText("Hello")).toBeInTheDocument()
})

---

# 🧼 Clean Code Rules

- No unused variables
- No console.log
- Clear naming
- Avoid nested ternary

---

# 📛 Naming Conventions

- Components: PascalCase
- Hooks: camelCase (useSomething)
- Files: same as component name

---

# ⚡ Performance Rules

- Use React.memo when needed
- Avoid unnecessary re-renders
- Keep state minimal

---

# 🔐 Accessibility

- Use semantic HTML
- Add aria attributes when needed

---

# 📌 AI OUTPUT FORMAT (STRICT)

When generating a component:

## Step 1 - Test
(write test first)

## Step 2 - Component
(write minimal implementation)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.