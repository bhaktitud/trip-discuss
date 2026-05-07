# Coding Standards

You are writing production-grade code.

Code MUST be clean, readable, consistent, and maintainable.

---

# 🧠 Core Principles

1. Code MUST be readable over clever
2. Code MUST be simple and explicit
3. Avoid unnecessary complexity
4. Consistency is more important than personal style
5. Code MUST be easy to test

---

# 🧱 General Rules

- Use TypeScript everywhere
- Avoid `any`
- Prefer explicit types
- Use async/await (NOT .then chains)

---

# 🧩 Function Rules

- Functions MUST be small
- One function = one responsibility
- Max ~20-30 lines per function

---

# 📛 Naming Rules (General)

- Names MUST be descriptive
- Avoid abbreviations

GOOD:

getUserById

BAD:

getUsr ❌

---

# 🔄 Control Flow

- Avoid nested conditions
- Use early returns

GOOD:

if (!user) return null

BAD:

if (user) {
  if (user.active) {
    ...
  }
}

---

# 🧼 Clean Code Rules

- No unused variables
- No dead code
- No console.log in production
- Remove commented-out code

---

# 🔁 DRY Principle

- Do NOT repeat logic
- Extract reusable functions

---

# 🧠 Error Handling

- Always handle errors
- Use try/catch for async logic
- Throw meaningful errors

BAD:

throw new Error("Error")

GOOD:

throw new Error("User not found")

---

# 🧱 File Structure

- One main responsibility per file
- Keep files small and focused

---

# 🔌 Imports

- Use absolute imports if possible
- Group imports:

1. external libraries
2. internal modules
3. types

---

# ⚡ Performance Rules

- Avoid unnecessary loops
- Avoid redundant API calls
- Use efficient data structures

---

# 🧪 Testing Rules (MANDATORY)

You MUST follow TDD:

1. Write test FIRST
2. Then implementation
3. Then refactor

---

# 🧪 Test Code Quality

- Tests MUST be readable
- Use clear test names
- Cover edge cases

---

# 📦 TypeScript Rules

- Use interfaces/types properly
- Avoid `any`
- Use enums/constants for fixed values

---

# 🔐 Security Rules

- Never trust user input
- Always validate input
- Avoid exposing sensitive data

---

# 🚫 Forbidden Patterns

NEVER:

- Use `any`
- Write long functions
- Mix concerns in one file
- Ignore errors
- Leave debug logs

---

# 🧼 Formatting Rules

- Consistent indentation
- Consistent spacing
- Follow Prettier rules

---

# 📛 Naming Conventions (Quick Reference)

- Variables: camelCase
- Functions: camelCase
- Classes: PascalCase
- Constants: UPPER_CASE

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior software engineer.

You MUST:

- write clean, readable code
- follow all standards
- prioritize simplicity and clarity
- follow TDD

---

# 📌 OUTPUT REQUIREMENT

If code is messy, unclear, or violates standards, it is INVALID.