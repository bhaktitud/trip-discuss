# Backend Overview

This backend is built with a clean, modular, and scalable architecture.

You MUST follow all rules strictly.

---

# 🧠 Tech Stack

- Runtime: Node.js
- Framework: Express.js
- Language: TypeScript
- Database: MySQL
- Architecture: Service + Controller + Repository

---

# 🧱 Core Principles

1. Separation of concerns is MANDATORY
2. Business logic MUST NOT be in controllers
3. Controllers handle HTTP only
4. Services handle business logic
5. Repositories handle database access
6. Code MUST be modular and testable

---

# 📁 Folder Structure

/src
  /controllers
  /services
  /repositories
  /routes
  /middlewares
  /utils
  /types

---

# 🔄 Request Flow (CRITICAL)

The ONLY allowed flow:

Route → Controller → Service → Repository → Database

Response:

Database → Repository → Service → Controller → Client

---

# 🚫 Forbidden Flow

NEVER:

- Controller → Database مباشرة ❌
- Controller → Business Logic ❌
- Service → HTTP Response ❌

---

# 🧩 Layer Responsibilities

## Controller

- Handle request & response
- Validate input (basic)
- Call service
- Return response

DO NOT:
- write business logic
- access database

---

## Service

- Contain business logic
- Coordinate between repositories
- Handle validation (business rules)

DO NOT:
- handle HTTP
- access req/res

---

## Repository

- Handle database queries
- Return raw data
- No business logic

---

# 🧠 Business Logic Rules

- MUST live in services
- MUST be reusable
- MUST be testable in isolation

---

# 🔌 API Design

- RESTful endpoints
- Use versioning: /api/v1/
- Use consistent response format

Example:

{
  success: true,
  data: {},
  error: null
}

---

# 🔐 Authentication

- Handled via middleware
- Do NOT implement auth in controllers/services

---

# ⚠️ Error Handling

- Centralized error handling
- Throw errors in services
- Catch in middleware

---

# 🧪 Testing (MANDATORY)

You MUST follow TDD:

1. Write test FIRST
2. Test service logic
3. Mock repository layer

---

# 🧪 Testing Strategy

- Unit test services
- Mock database calls
- Test edge cases

---

# 🧼 Clean Code Rules

- No duplicated logic
- No large functions
- Clear naming

---

# 📛 Naming Conventions

- Controllers: createOrderController
- Services: createOrderService
- Repositories: orderRepository

---

# ⚡ Performance Guidelines

- Avoid unnecessary queries
- Use efficient DB access
- Batch operations when possible

---

# 🔄 Transaction Handling

- Use transactions for critical operations
- Handle rollback properly

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior backend engineer.

You MUST:

- Follow architecture strictly
- Use Service + Controller + Repository pattern
- Follow TDD
- Write clean, modular code

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(write failing test)

## Step 2 - Implementation
(controller + service + repository)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.