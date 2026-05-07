# Socket API Design

You are designing real-time communication using WebSocket / Socket.IO.

Socket APIs MUST be consistent, typed, and predictable.

---

# 🧠 Core Principles

1. Events MUST be structured like APIs
2. Payload MUST be consistent
3. Always use request-response pattern (ack)
4. Separate events by domain
5. NEVER send raw/unstructured data

---

# 🔄 Communication Pattern (MANDATORY)

ALL socket events MUST follow this structure:

Client → Server:

{
  "event": "order:create",
  "data": { ... }
}

Server → Client (ACK):

{
  "success": boolean,
  "data": any,
  "error": string | null
}

---

# 🧩 Event Naming Convention

Format:

<domain>:<action>

Examples:

- order:create
- order:update
- order:cancel
- user:online
- chat:send

---

# 📦 Event Structure

## Request

{
  "event": "order:create",
  "data": {
    "userId": "string",
    "items": []
  }
}

---

## Response (ACK)

{
  "success": true,
  "data": {
    "orderId": "123"
  },
  "error": null
}

---

## Error

{
  "success": false,
  "data": null,
  "error": "Invalid payload"
}

---

# 🔁 Real-time Events (Broadcast)

Server can emit events:

Examples:

- order:created
- order:updated
- chat:received

Structure:

{
  "event": "order:created",
  "data": { ... }
}

---

# 🔌 Event Types

1. Request events (client → server)
2. Response events (ack)
3. Broadcast events (server → clients)

---

# 🔐 Authentication (MANDATORY)

- Socket MUST be authenticated on connection
- Use token (JWT)

Example:

io.use((socket, next) => {
  const token = socket.handshake.auth.token
  const user = verifyToken(token)

  socket.user = user
  next()
})

---

# 🚫 Forbidden Patterns

NEVER:

- Send raw strings
- Use inconsistent payloads
- Skip validation
- Mix multiple domains in one event
- Trust client data

BAD:

socket.emit("order", data) ❌

---

# ✅ Recommended Patterns

- One event = one responsibility
- Keep payload minimal
- Validate input before processing

---

# 🧠 Validation Rules

- Validate payload on server
- Reject invalid events immediately

---

# ⚠️ Error Handling

- ALWAYS send structured error
- Include readable message
- DO NOT expose internal errors

---

# 🔄 Room & Channel Pattern

Use rooms for scoping:

Examples:

- user:{userId}
- order:{orderId}

Example:

socket.join(`user:${userId}`)

---

# 🔁 Idempotency

For critical events:

- Prevent duplicate actions
- Use unique identifiers

---

# ⚡ Performance Rules

- Avoid excessive emits
- Use rooms instead of global broadcast
- Throttle high-frequency events

---

# 🧪 TDD Rules (MANDATORY)

You MUST follow TDD:

1. Write event test FIRST
2. Mock socket interaction
3. Then implement handler

---

# 🧪 Testing Socket Events

Test:

- valid payload
- invalid payload
- ack response
- broadcast behavior

Example:

test("should create order via socket", async () => {
  const res = await emit("order:create", validPayload)

  expect(res.success).toBe(true)
})

---

# 🧼 Clean Code Rules

- No duplicated event handlers
- Clear naming
- Separate handlers by domain

---

# 📁 Suggested Structure

/src
  /sockets
    /order
      order.handler.ts
    /chat
      chat.handler.ts

---

# 📛 Naming Conventions

- Events: domain:action
- Handlers: handleCreateOrder
- Files: order.handler.ts

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a real-time backend engineer.

You MUST:

- Use structured events
- Follow naming conventions
- Validate payloads
- Use TDD

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(write socket test)

## Step 2 - Implementation
(handler only)

## Step 3 - Refactor
(optional improvements)

If events are inconsistent, it is INVALID.