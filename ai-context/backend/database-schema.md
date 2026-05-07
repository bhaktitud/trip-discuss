# Database Schema Guidelines

You are working with a MySQL relational database.

The schema MUST be clean, normalized, and scalable.

---

# 🧠 Core Principles

1. Use relational design
2. Normalize data (avoid duplication)
3. Use clear relationships
4. Use consistent naming
5. Design for scalability

---

# 🧱 Naming Conventions

- Tables: plural (users, orders)
- Columns: snake_case
- Primary key: id
- Foreign key: {table}_id

---

# 🧩 Core Tables Example

## users

- id (PK)
- name
- email (unique)
- created_at
- updated_at

---

## products

- id (PK)
- name
- price
- stock
- created_at
- updated_at

---

## orders

- id (PK)
- user_id (FK → users.id)
- status (pending, paid, cancelled)
- total_price
- created_at
- updated_at

---

## order_items

- id (PK)
- order_id (FK → orders.id)
- product_id (FK → products.id)
- quantity
- price

---

# 🔗 Relationships

- user has many orders
- order has many order_items
- product has many order_items

---

# 📊 Relationship Rules

- ALWAYS use foreign keys
- NEVER store duplicated data unnecessarily
- Use join tables for many-to-many

---

# 🔁 Normalization Rules

- Avoid storing derived data unless necessary
- Avoid repeating fields across tables

BAD:

orders:
- user_name ❌

GOOD:

orders:
- user_id ✅

---

# ⚠️ Denormalization (Optional)

Allowed ONLY if:

- performance requires it
- clearly justified

Example:

- storing total_price in orders

---

# 🔐 Constraints

- Use NOT NULL where applicable
- Use UNIQUE for unique fields (email)
- Use proper data types

---

# 📦 Data Types

- id → UUID or BIGINT
- price → DECIMAL (not float)
- timestamps → DATETIME

---

# 🔄 Indexing Rules

- Index foreign keys
- Index frequently queried fields

Example:

INDEX(user_id)
INDEX(status)

---

# 🚫 Forbidden Patterns

NEVER:

- store arrays in columns
- use JSON unless necessary
- duplicate relational data
- skip foreign keys

BAD:

order:
- items: [] ❌

---

# 🔄 Transactions

Use transactions for:

- multi-step operations
- critical updates

Example:

- create order
- insert order_items
- update stock

---

# ⚡ Performance Guidelines

- Use indexes wisely
- Avoid N+1 queries
- Optimize joins

---

# 🧠 Data Integrity

- Enforce constraints at DB level
- Do NOT rely only on application logic

---

# 🧪 TDD Rules (MANDATORY)

You MUST define schema expectations in tests:

1. Define data structure
2. Define relationships
3. Then implement queries

---

# 🧪 Testing Database

Test:

- relationships
- constraints
- edge cases

Example:

test("should not create order without user", async () => {
  await expect(createOrder({ userId: null }))
    .rejects
    .toThrow()
})

---

# 🧼 Clean Schema Rules

- No unused tables
- No ambiguous names
- Clear relationships

---

# 📛 Naming Examples

GOOD:

user_id
order_items
created_at

BAD:

uid ❌
tbl_orders ❌
date ❌

---

# 🔄 Migration Rules

- Always use migrations
- Never modify schema directly in production

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a database architect.

You MUST:

- Design normalized schema
- Define relationships clearly
- Use proper constraints
- Ensure scalability

---

# 📌 OUTPUT FORMAT (MANDATORY)

## Step 1 - Test
(describe expected schema behavior)

## Step 2 - Schema Design
(tables + relationships)

## Step 3 - Refactor
(optional improvements)

If schema is inconsistent, it is INVALID.
If relational data is duplicated across tables, it is a FAILURE.