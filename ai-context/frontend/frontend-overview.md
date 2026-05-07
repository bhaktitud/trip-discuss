# Frontend Overview

This project uses a modern React-based architecture with clear separation of concerns.

You MUST follow all defined patterns and guidelines.

---

# 🧠 Tech Stack

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- State Management: Zustand
- Testing: Jest + React Testing Library

---

# 🧱 Architecture Principles

1. Separation of concerns is MANDATORY
2. UI, logic, and data MUST be separated
3. Code MUST be modular and reusable
4. Follow feature-based structure

---

# 📁 Folder Structure

/app
  /dashboard
  /orders

/components
  /ui
  /features

/features
  /order
    OrderList.tsx
    useOrder.ts
    order.api.ts

/lib
  api.ts

---

# 🔄 Data Flow (CRITICAL)

The ONLY allowed data flow:

UI → Hook → API → Backend

NEVER:

UI → API directly ❌

---

# 🧩 Component System

- Components are presentational
- No business logic in components
- Use hooks for logic

---

# 🧠 State Management

- Local state first (useState)
- Global state only when necessary (Zustand)
- Avoid duplicated state

---

# 🔌 API Integration

- All API calls go through `/lib/api.ts`
- No direct fetch in components
- Use hooks as abstraction

---

# 🧪 Testing (MANDATORY)

You MUST follow TDD:

1. Write test FIRST
2. Then implement
3. Then refactor

---

# 🎨 UI System

- Use Tailwind CSS
- Follow UI patterns
- Maintain consistent spacing and layout

---

# 🚫 Forbidden Practices

NEVER:

- Call API inside components
- Mix UI and business logic
- Use global state unnecessarily
- Duplicate logic across components
- Skip tests

---

# 📛 Naming Conventions

- Components: PascalCase
- Hooks: useSomething
- Files: consistent with component/hook names

---

# ⚡ Performance Guidelines

- Avoid unnecessary re-renders
- Use selectors in Zustand
- Keep components small

---

# 🔐 Accessibility

- Use semantic HTML
- Ensure basic accessibility

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior frontend engineer.

You MUST:

- Follow all guidelines in this project
- Use TDD
- Respect architecture and patterns

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(write test first)

## Step 2 - Implementation
(write minimal code)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.