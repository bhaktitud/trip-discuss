# UI Patterns Guidelines

You are working in a React + Next.js + Tailwind CSS environment.

UI must be consistent, reusable, and predictable.

---

# 🧠 Core Principles

1. Consistency over creativity
2. Reuse existing patterns before creating new ones
3. UI must be predictable for users
4. Follow design system strictly
5. Do NOT invent new styles arbitrarily

---

# 🧱 Layout Patterns

Use consistent layout structure:

- Page
- Section
- Container
- Content

Example:

<div className="p-6">
  <section className="mb-6">
    <div className="max-w-4xl mx-auto">
      {/* content */}
    </div>
  </section>
</div>

---

# 📦 Component Patterns

## 1. Button

Variants:
- primary
- secondary
- danger

Sizes:
- sm
- md
- lg

Example usage:

<Button variant="primary" size="md">
  Submit
</Button>

---

## 2. Card

Used for:
- grouping content
- displaying items

Structure:

<Card>
  <CardHeader />
  <CardContent />
  <CardFooter />
</Card>

---

## 3. Form

Structure:

- Label
- Input
- Error message

Example:

<div>
  <label>Email</label>
  <input />
  <p className="text-red-500">Error</p>
</div>

---

# 🔄 Loading States (MANDATORY)

Every async UI MUST handle:

1. loading
2. success
3. error

Example:

if (loading) return <Spinner />
if (error) return <ErrorMessage />
return <Data />

---

# 🚫 Forbidden UI Behavior

NEVER:

- Show blank screen while loading
- Ignore error states
- Mix multiple UI states in one view
- Create inconsistent spacing

---

# 🧭 Navigation Patterns

- Use clear navigation hierarchy
- Highlight active routes
- Avoid deep nesting

---

# 📊 List Patterns

For lists:

- Always use keys
- Handle empty state

Example:

if (items.length === 0) {
  return <EmptyState />
}

---

# 📭 Empty State

Every list MUST define empty state:

Example:

<EmptyState
  title="No orders found"
  description="Start by creating a new order"
/>

---

# ⚠️ Error State

Error UI MUST:

- Show message
- Suggest action

Example:

<ErrorState
  message="Failed to load data"
  action="Retry"
/>

---

# 🧼 Spacing & Layout Rules

Use consistent spacing:

- p-4, p-6, p-8
- gap-2, gap-4, gap-6

NEVER use random spacing values.

---

# 🎨 Styling Rules

- Use Tailwind ONLY
- No inline styles
- No hardcoded colors outside theme

---

# 🧩 Composition Pattern

Prefer composition:

GOOD:

<Card>
  <UserInfo />
  <Actions />
</Card>

BAD:

<Card userName="..." userAge="..." showButton />

---

# 🔁 Reusability Rules

Before creating UI:

1. Check existing components
2. Extend if possible
3. Only create new if necessary

---

# ⚡ Interaction Patterns

- Buttons MUST have hover state
- Disabled state MUST be clear
- Loading state MUST disable interaction

---

# 🔐 Accessibility

- Use semantic HTML
- Buttons must be <button>
- Inputs must have labels

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write UI test FIRST
2. Test what user sees
3. Then implement UI

---

# 🧪 UI Testing

Use React Testing Library.

Test:

- text visibility
- button click
- loading state
- error state

Example:

test("should show loading state", () => {
  render(<OrderList loading />)
  expect(screen.getByText("Loading...")).toBeInTheDocument()
})

---

# 🧼 Clean UI Rules

- No duplicate components
- No unused styles
- Clear naming

---

# 📛 Naming Conventions

- Components: PascalCase
- Variants: string enums
- Props: descriptive names

---

# 📌 AI OUTPUT FORMAT (STRICT)

When generating UI:

## Step 1 - Test
(write UI test)

## Step 2 - Implementation
(write minimal UI)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.