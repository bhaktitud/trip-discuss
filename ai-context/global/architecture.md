# System Architecture

This project follows a clean, modular, and scalable fullstack architecture.

You MUST follow all architectural rules strictly.

---

# 🧠 Core Principles

1. Separation of concerns is MANDATORY
2. Each layer has a single responsibility
3. Code MUST be modular and reusable
4. No tight coupling between layers
5. All logic MUST be testable

---

# 🧱 High-Level Architecture

The system consists of:

- Frontend (UI layer)
- Backend (API + business logic)
- Database (data persistence)
- Realtime layer (WebSocket)

---

# 🔄 System Flow

## REST Flow

Frontend → API → Controller → Service → Repository → Database

Response:

Database → Repository → Service → Controller → Frontend

---

## Realtime Flow

Frontend → Socket Event → Handler → Service → Repository → Database

Broadcast:

Server → Clients via events

---

# 🧩 Layer Breakdown

## 1. Frontend

Responsibilities:

- Render UI
- Handle user interaction
- Call API via hooks
- Display data

MUST NOT:

- contain business logic
- call API directly (without abstraction)

---

## 2. Controller Layer (Backend)

Responsibilities:

- Handle HTTP requests
- Validate input (basic)
- Call services
- Return response

MUST NOT:

- contain business logic
- access database directly

---

## 3. Service Layer (Core Logic)

Responsibilities:

- Business logic
- Validation (business rules)
- Orchestrate repositories

MUST NOT:

- handle HTTP
- access req/res
- contain raw SQL

---

## 4. Repository Layer

Responsibilities:

- Database queries
- Data access abstraction

MUST NOT:

- contain business logic

---

## 5. Database Layer

Responsibilities:

- Store structured data
- Enforce constraints
- Maintain relationships

---

## 6. Realtime Layer (Socket)

Responsibilities:

- Handle socket events
- Delegate logic to services
- Emit structured events

MUST NOT:

- contain business logic

---

# 🔌 Communication Rules

- Frontend ↔ Backend: REST API
- Frontend ↔ Backend: WebSocket (for realtime)
- Backend ↔ Database: Repository only

---

# 🚫 Forbidden Architecture Patterns

NEVER:

- Controller → Database مباشرة ❌
- Component → API directly ❌
- Service → HTTP response ❌
- Socket handler → business logic ❌
- Cross-layer shortcuts ❌

---

# 🔁 Data Flow Rules

- Data MUST flow in one direction
- No circular dependencies
- No shared mutable state across layers

---

# 🧠 Dependency Rules

Allowed:

- Controller → Service
- Service → Repository
- Repository → Database

NOT allowed:

- Service → Controller ❌
- Repository → Service ❌

---

# 🧪 Testing Strategy

- Frontend: test components & hooks
- Backend: test services (primary)
- API: test endpoints
- Socket: test event handlers

---

# 🔐 Security Layer

- Auth handled via middleware
- No auth logic inside services
- Validate all inputs

---

# ⚡ Scalability Considerations

- Modular services
- Stateless backend
- Easy to split into microservices
- Reusable components

---

# 🧼 Clean Architecture Rules

- Small functions
- Clear boundaries
- No duplicated logic
- Explicit dependencies

---

# 📁 Project Structure (Overview)

/frontend
/backend
  /controllers
  /services
  /repositories
  /routes
  /sockets

/shared (optional)

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior system architect.

You MUST:

- follow layer separation strictly
- avoid shortcuts
- respect all architectural boundaries
- write modular and scalable code

---

# 📌 OUTPUT REQUIREMENT

If any layer violates architecture rules, the output is INVALID.