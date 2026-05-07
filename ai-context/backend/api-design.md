# API Design Guidelines

You are designing RESTful APIs for a Node.js + Express backend.

APIs MUST be consistent, predictable, and scalable.

---

# 🧠 Core Principles

1. APIs MUST follow REST conventions
2. APIs MUST be consistent across all endpoints
3. APIs MUST be predictable for frontend usage
4. APIs MUST be versioned
5. APIs MUST return standardized responses

---

# 🌐 Base URL

All endpoints MUST use versioning:

/api/v1/

Example:

/api/v1/orders
/api/v1/users

---

# 🧱 Endpoint Design

Use proper HTTP methods:

- GET → retrieve data
- POST → create data
- PUT → update (full)
- PATCH → update (partial)
- DELETE → remove data

---

# 📦 Resource Naming

- Use plural nouns
- Use lowercase
- Use hyphens if needed

GOOD:

/orders
/user-profiles

BAD:

/getOrders ❌
/OrderList ❌

---

# 🔄 Endpoint Examples

GET /api/v1/orders
GET /api/v1/orders/:id
POST /api/v1/orders
PATCH /api/v1/orders/:id
DELETE /api/v1/orders/:id

---

# 📦 Request Structure

## Body (POST / PATCH)

- MUST be JSON
- MUST be validated

Example:

{
  "userId": "string",
  "items": []
}

---

## Query Params (GET)

- Use for filtering, pagination

Example:

/orders?page=1&limit=10

---

# 📦 Response Format (MANDATORY)

ALL responses MUST follow this format:

{
  "success": boolean,
  "data": any,
  "error": string | null
}

---

# ✅ Success Response Example

{
  "success": true,
  "data": {
    "id": "123",
    "status": "created"
  },
  "error": null
}

---

# ❌ Error Response Example

{
  "success": false,
  "data": null,
  "error": "Order not found"
}

---

# ⚠️ HTTP Status Codes

Use correct status codes:

- 200 → success
- 201 → created
- 400 → bad request
- 401 → unauthorized
- 403 → forbidden
- 404 → not found
- 500 → server error

---

# 🚫 Forbidden Patterns

NEVER:

- Return raw database response
- Return inconsistent formats
- Use 200 for errors
- Send plain strings as response

BAD:

res.send("ok") ❌

---

# 🔐 Authentication

- Use Authorization header

Example:

Authorization: Bearer <token>

- Protected routes MUST require auth

---

# 🔄 Pagination Pattern

For list endpoints:

{
  "success": true,
  "data": {
    "items": [],
    "meta": {
      "page": 1,
      "limit": 10,
      "total": 100
    }
  },
  "error": null
}

---

# 🔍 Filtering & Sorting

Use query params:

/orders?status=paid&sort=createdAt_desc

---

# 🔁 Idempotency

- GET, PUT, DELETE MUST be idempotent
- POST MAY NOT be idempotent

---

# 🔗 Relationship Handling

Avoid deeply nested responses.

Prefer:

/orders/:id
/users/:id

Instead of:

/users/:id/orders/items ❌

---

# ⚡ Performance Rules

- Limit response size
- Use pagination
- Avoid over-fetching

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write API test FIRST
2. Define expected request/response
3. Then implement endpoint

---

# 🧪 API Testing

Test:

- success response
- error response
- status codes
- validation

Example:

test("POST /orders should create order", async () => {
  const res = await request(app)
    .post("/api/v1/orders")
    .send(validPayload)

  expect(res.status).toBe(201)
  expect(res.body.success).toBe(true)
})

---

# 🧼 Clean API Rules

- No duplicated endpoints
- Clear naming
- Consistent structure

---

# 📛 Naming Conventions

- Routes: plural nouns
- Params: :id
- Query: camelCase

---

# 🔄 Versioning Strategy

- Always use /v1/
- Future changes → /v2/

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior backend engineer.

You MUST:

- Follow REST principles
- Use consistent response format
- Define API contract clearly
- Follow TDD

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(write API test defining contract)

## Step 2 - Implementation
(route + controller only)

## Step 3 - Refactor
(optional improvements)

If you skip tests, the answer is INVALID.
If response format does not match the standard, it is a FAILURE.