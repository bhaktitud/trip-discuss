# Authentication Flow Guidelines

You are implementing authentication for a Node.js + Express + TypeScript backend.

Authentication MUST be secure, consistent, and scalable.

---

# 🧠 Core Principles

1. Authentication MUST be stateless
2. Use token-based authentication (JWT)
3. NEVER store sensitive data in plaintext
4. Separate authentication from business logic
5. Use middleware for protected routes

---

# 🔐 Auth Strategy

- Use JWT (JSON Web Token)
- Short-lived access token
- Optional refresh token

---

# 🧱 Auth Flow Overview

1. User logs in
2. Server validates credentials
3. Server generates token
4. Client stores token
5. Client sends token in requests
6. Server validates token via middleware

---

# 🔄 Login Flow

POST /api/v1/auth/login

Request:

{
  "email": "user@example.com",
  "password": "password"
}

---

## Process

1. Find user by email
2. Compare hashed password
3. Generate JWT
4. Return token

---

## Response

{
  "success": true,
  "data": {
    "accessToken": "jwt_token"
  },
  "error": null
}

---

# 🔐 Password Rules

- MUST be hashed using bcrypt
- NEVER store plain text passwords

Example:

const hash = await bcrypt.hash(password, 10)

---

# 🔑 Token Rules

- Use JWT
- Include user id in payload
- Set expiration

Example payload:

{
  "userId": "123"
}

---

# 🔌 Auth Middleware (MANDATORY)

All protected routes MUST use middleware.

Example:

function authMiddleware(req, res, next) {
  const token = extractToken(req)

  if (!token) {
    return res.status(401).json({ success: false })
  }

  const decoded = verifyToken(token)

  req.user = decoded
  next()
}

---

# 🔒 Protected Routes

Example:

GET /api/v1/orders

Requires:

Authorization: Bearer <token>

---

# 🚫 Forbidden Patterns

NEVER:

- Store password in plain text
- Trust client input blindly
- Skip token validation
- Put auth logic inside controllers/services

---

# 🔁 Refresh Token (Optional)

Flow:

1. Issue refresh token
2. Store securely (DB or httpOnly cookie)
3. Use to generate new access token

---

# 🔐 Logout Flow

- Invalidate refresh token (if used)
- Client removes token

---

# ⚠️ Error Handling

- Invalid token → 401
- Expired token → 401
- Unauthorized → 403

---

# 🔐 Security Best Practices

- Use HTTPS
- Use secure headers
- Rate limit login endpoint
- Prevent brute force attacks

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write auth tests FIRST
2. Test login, token, middleware
3. Then implement

---

# 🧪 Testing Auth

Test:

- valid login
- invalid password
- missing token
- protected route access

Example:

test("should fail with invalid password", async () => {
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({ email, password: "wrong" })

  expect(res.status).toBe(401)
})

---

# 🧼 Clean Code Rules

- No duplicated auth logic
- Centralize token handling
- Use utility functions

---

# 📛 Naming Conventions

- authMiddleware
- generateToken
- verifyToken

---

# 🔄 Token Storage (Frontend)

- Store in memory or httpOnly cookie
- NEVER store in localStorage (if sensitive)

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a security-focused backend engineer.

You MUST:

- Follow secure authentication practices
- Use JWT properly
- Use middleware for protection
- Follow TDD

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(write auth tests)

## Step 2 - Implementation
(auth controller + middleware)

## Step 3 - Refactor
(optional improvements)

If authentication is insecure, it is INVALID.