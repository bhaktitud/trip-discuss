# Naming Conventions

You are writing code for a production-grade system.

Naming MUST be consistent, descriptive, and predictable.

---

# 🧠 Core Principles

1. Names MUST describe intent clearly
2. Avoid abbreviations
3. Be consistent across the codebase
4. Prefer longer but clear names over short unclear ones

---

# 📛 General Naming Rules

- Use English only
- Use meaningful words
- Avoid generic names like data, value, temp

BAD:

data ❌  
value ❌  
tmp ❌  

GOOD:

userData  
orderList  
paymentStatus  

---

# 🔤 Case Conventions

| Type        | Convention   | Example              |
|------------|-------------|----------------------|
| Variables   | camelCase   | userName             |
| Functions   | camelCase   | getUserById          |
| Components  | PascalCase  | OrderCard            |
| Classes     | PascalCase  | UserService          |
| Constants   | UPPER_CASE  | MAX_RETRY_COUNT      |
| Files       | kebab-case / consistent | order-service.ts |

---

# 🧩 Function Naming

Functions MUST use verbs.

Examples:

- getUser
- createOrder
- updatePaymentStatus
- deleteItem

BAD:

- userData ❌
- order ❌

---

# 📦 Variable Naming

Variables MUST describe what they contain.

Examples:

- user
- orders
- totalPrice
- isLoading

Boolean MUST use prefixes:

- isActive
- hasPermission
- canEdit

---

# 🧠 Service Naming

Pattern:

<action><Entity>Service

Examples:

- createOrderService
- getUserService
- updatePaymentService

---

# 🧱 Controller Naming

Pattern:

<action><Entity>Controller

Examples:

- createOrderController
- getUserController

---

# 🗄️ Repository Naming

Pattern:

<Entity>Repository

Examples:

- userRepository
- orderRepository

---

# 🔌 API Naming

Endpoints:

- use plural nouns
- lowercase

Examples:

/api/v1/users  
/api/v1/orders  

---

# 🔄 Hook Naming (Frontend)

Pattern:

use<Entity>

Examples:

- useUser
- useOrders
- useAuth

---

# 🧩 Component Naming (Frontend)

Pattern:

<Entity><Type>

Examples:

- OrderCard
- UserList
- PaymentForm

---

# 🔁 Event Naming (Socket)

Pattern:

<domain>:<action>

Examples:

- order:create
- order:update
- chat:send

---

# 📁 File Naming

- Use consistent format (kebab-case recommended)

Examples:

- order.service.ts
- user.controller.ts
- auth.middleware.ts

---

# 🚫 Forbidden Naming

NEVER:

- use single-letter variables (except loops)
- use abbreviations (usr, ord)
- use vague names (data, info)
- mix naming styles

---

# 🧠 Domain Consistency

Use the SAME word across the system.

Example:

If you use "order":
- DO NOT switch to "purchase"

BAD:

orderService + purchaseController ❌

---

# 🔁 Plural vs Singular

- Singular → entity (user, order)
- Plural → collections (users, orders)

---

# 🧼 Clean Naming Rules

- Avoid redundancy

BAD:

userDataObject ❌

GOOD:

user

---

# 🔐 Boolean Naming

MUST be readable:

GOOD:

isActive  
hasAccess  
canDelete  

BAD:

active ❌  
flag ❌  

---

# 📌 AI INSTRUCTIONS (STRICT)

You are a senior engineer.

You MUST:

- use consistent naming
- follow all patterns
- avoid ambiguity
- keep names descriptive

---

# 📌 OUTPUT REQUIREMENT

If naming is inconsistent or unclear, the output is INVALID.