# Restock Engineering Handbook

Version 1.0 (draft). This handbook implements the Restock SRS v1.0.

1. [System overview](#1-system-overview)
2. [System design](#2-system-design)
3. [File structure](#3-file-structure)
4. [Backend design](#4-backend-design)
5. [Frontend design](#5-frontend-design)
6. [Database design](#6-database-design)
7. [Coding standards](#7-coding-standards)

---

## 1. System overview

Restock is a web-based ERP for one small wholesale or retail business. It manages products, stock, purchasing, sales, payments and reorder suggestions.

**Principles**

1. Stock and money must always be correct.
2. Every stock change is recorded and never edited.
3. The server enforces every rule; the client only helps the user.
4. Prefer the simplest design that meets the requirement.

**Roles:** Admin, Manager, Storekeeper, Sales, Accountant (permission matrix in SRS 2.3).

**Out of scope for v1:** full accounting, HR, offline sales, payment gateways, multiple companies.

---

## 2. System design

A **modular monolith**: one deployable API with strict module boundaries.

```mermaid
flowchart LR
  B[Browser: React] -->|HTTPS| C[Caddy]
  C -->|static files| W[Web build]
  C -->|/api/v1| A[NestJS API]
  A --> P[(PostgreSQL 18)]
  A --> R[(Redis)]
  R --> J[Worker]
  J --> P
  J --> S[(S3 storage)]
  J --> E[Email service]
```

The worker runs from the same codebase as the API. Add Redis and the worker when the first background job is built.

### Completing a sale

```mermaid
sequenceDiagram
  participant U as Sales user
  participant A as API
  participant D as Database
  U->>A: POST /sales/{id}/complete
  A->>D: BEGIN
  A->>D: Lock sale, check it is DRAFT
  A->>D: Lock stock rows (ordered by product id)
  alt Enough stock
    A->>D: Update levels, add movements
    A->>D: Take invoice number, create invoice
    A->>D: Write audit entry, COMMIT
    A-->>U: 200 with invoice
  else Short
    A->>D: ROLLBACK
    A-->>U: 409 INSUFFICIENT_STOCK
  end
```

### Environments

| Environment | Purpose | Data |
|---|---|---|
| Local | Development, via Docker Compose | Seed data |
| Staging | Release testing | Fictional |
| Production | Live use | Real, backed up with point-in-time recovery |

---

## 3. File structure

```text
restock/
├── apps/
│   ├── api/
│   │   ├── prisma/            # schema, migrations, seed
│   │   ├── src/
│   │   │   ├── common/        # guards, filters, pipes, decorators
│   │   │   ├── config/
│   │   │   ├── database/
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   ├── catalog/
│   │   │   │   ├── partners/
│   │   │   │   ├── inventory/
│   │   │   │   ├── purchasing/
│   │   │   │   ├── sales/
│   │   │   │   ├── payments/
│   │   │   │   ├── reorder/
│   │   │   │   ├── reports/
│   │   │   │   └── audit/
│   │   │   ├── main.ts
│   │   │   └── worker.ts
│   │   └── test/
│   └── web/
│       └── src/
│           ├── app/           # router, providers, layout
│           ├── features/      # one folder per business area
│           ├── components/    # shared UI
│           ├── lib/           # api client, formatting
│           └── styles/        # design tokens
├── packages/
│   └── shared/                # Zod schemas, types, permissions
├── e2e/                       # Playwright
├── docs/
├── .github/workflows/
└── docker-compose.yml
```

---

## 4. Backend design

### Module layout

```text
modules/sales/
├── sales.module.ts
├── sales.controller.ts     # HTTP only
├── sales.service.ts        # business rules and transactions
├── sales.repository.ts     # database access
├── dto/
└── sales.service.spec.ts
```

- Flow is `controller → service → repository`.
- A module calls another only through its exported service.
- **Only `inventory` changes stock.** Purchasing and sales call `InventoryService.applyMovements(tx, movements)` inside their own transaction.

### API conventions

- Base path `/api/v1`, plural nouns, JSON.
- Actions that change state are explicit: `POST /sales/{id}/complete`.
- Lists accept `page`, `pageSize` (max 100), `sort` and filters.
- Money and quantities are sent as strings to avoid rounding errors.
- Sale completion, goods receipt and payment require an `Idempotency-Key` header.

| Area | Main endpoints |
|---|---|
| Auth | `POST /auth/login`, `/auth/logout`, `/auth/reset-password` |
| Catalog | `GET, POST /products`, `GET, PATCH /products/{id}` |
| Inventory | `GET /stock`, `GET /products/{id}/timeline`, `POST /stock/adjustments`, `/stock/transfers` |
| Purchasing | `GET, POST /purchase-orders`, `POST /purchase-orders/{id}/receipts` |
| Sales | `GET, POST /sales`, `POST /sales/{id}/complete`, `/sales/{id}/returns` |
| Payments | `POST /invoices/{id}/payments` |
| Reorder | `GET /reorder-suggestions`, `POST /reorder-suggestions/purchase-orders` |
| Reports | `GET /dashboard`, `GET /reports/{type}` |

### Errors

```json
{
  "code": "INSUFFICIENT_STOCK",
  "message": "Not enough stock to complete this sale.",
  "details": [{ "productId": "…", "available": "3", "requested": "5" }],
  "requestId": "…"
}
```

Use 400 (validation), 401, 403, 404, 409 (state or stock conflict) and 500. Never return stack traces.

### Security

- Server-side sessions stored in PostgreSQL, in `Secure`, `HttpOnly`, `SameSite=Lax` cookies.
- CSRF protection on all state-changing requests.
- Argon2id password hashing; login rate limit and lockout.
- A permission guard on every route, denying by default: `@RequirePermission('sales:complete')`.

### Reorder calculation

```text
daily        = units sold in last 30 days (net of returns) / 30
reorderPoint = daily × leadTime + safetyStock
suggested    = max(0, ceil(daily × (leadTime + 7) + safetyStock − onHand − onOrder))
```

---

## 5. Frontend design

### State

| Kind | Tool |
|---|---|
| Server data | TanStack Query |
| Forms | React Hook Form with shared Zod schemas |
| Filters and pages | URL search parameters |
| Local UI | `useState` |

### Routes

`/login`, `/`, `/products`, `/products/:id`, `/inventory`, `/purchase-orders`, `/sales`, `/sales/new`, `/reorder`, `/reports`, `/settings`

### Design tokens

```css
:root {
  --color-primary: #143D3A;
  --color-primary-hover: #0C2826;
  --color-accent: #F2A23A;
  --color-mint: #D7EDE8;
  --color-canvas: #F6F8F7;
  --color-surface: #FFFFFF;
  --color-border: #D5E0DD;
  --color-muted: #4F6461;
  --color-success: #1F7A4D;
  --color-warning: #8A5A00;
  --color-danger: #B3362B;
  --color-info: #1D5F8A;
  --font-heading: "Figtree", sans-serif;
  --font-body: "Inter", sans-serif;
  --radius-control: 8px;
  --radius-card: 12px;
}
```

Spacing uses a 4px base. Controls are 44px high. Text on amber is dark teal.

### UI rules

- Every data view handles loading (`RestockLoader`), empty, error and success.
- Disable submit buttons while a request is running.
- Hide actions the user lacks permission for; the server still checks.
- Numbers are right aligned with tabular figures.
- Screens are keyboard usable and work from 360px wide.

---

## 6. Database design

```mermaid
erDiagram
  ROLE ||--o{ USER : has
  CATEGORY ||--o{ PRODUCT : groups
  SUPPLIER |o--o{ PRODUCT : prefers
  PRODUCT ||--o{ STOCK_LEVEL : has
  WAREHOUSE ||--o{ STOCK_LEVEL : holds
  PRODUCT ||--o{ STOCK_MOVEMENT : records
  SUPPLIER ||--o{ PURCHASE_ORDER : receives
  PURCHASE_ORDER ||--|{ PURCHASE_LINE : contains
  PURCHASE_ORDER ||--o{ GOODS_RECEIPT : fulfilled_by
  GOODS_RECEIPT ||--|{ RECEIPT_LINE : contains
  CUSTOMER ||--o{ SALE : places
  SALE ||--|{ SALE_LINE : contains
  SALE ||--o| INVOICE : produces
  INVOICE ||--o{ PAYMENT : paid_by
```

### Tables

Every table has `id uuid` (default `uuidv7()`) and `created_at timestamptz`. Editable tables also have `updated_at`.

| Table | Columns |
|---|---|
| roles | name, permissions |
| users | role_id, email, password_hash, is_active, failed_logins, locked_until |
| sessions | user_id, token_hash, expires_at |
| categories | name |
| products | category_id, supplier_id, sku, barcode, name, unit, sale_price, average_cost, safety_stock, archived_at |
| warehouses | name, location |
| stock_levels | product_id, warehouse_id, quantity |
| stock_movements | product_id, warehouse_id, type, quantity, source_type, source_id, reason, user_id |
| suppliers | name, phone, email, lead_time_days |
| customers | name, phone, email |
| purchase_orders | supplier_id, warehouse_id, number, status |
| purchase_lines | purchase_order_id, product_id, quantity, received_quantity, unit_cost |
| goods_receipts | purchase_order_id, user_id |
| receipt_lines | receipt_id, purchase_line_id, quantity |
| sales | customer_id, warehouse_id, status, subtotal, discount, tax, total, completed_at |
| sale_lines | sale_id, product_id, quantity, unit_price, unit_cost, discount |
| invoices | sale_id, number, total, issued_at |
| payments | invoice_id, purchase_order_id, amount, method, user_id |
| returns | sale_id, purchase_order_id, user_id, reason |
| return_lines | return_id, sale_line_id, purchase_line_id, quantity, condition |
| document_counters | type, next_number |
| idempotency_keys | user_id, key, response |
| audit_logs | user_id, action, entity, entity_id, old_values, new_values |

### Types and constraints

- Money: `numeric(14,2)`. Unit cost: `numeric(14,4)`. Quantity: `numeric(14,3)`.
- Unique: `users.email`, `products.sku`, `products.barcode`, `invoices.number`, `stock_levels(product_id, warehouse_id)`, `idempotency_keys(user_id, key)`.
- `CHECK (quantity >= 0)` on `stock_levels`.
- `CHECK (received_quantity <= quantity)` on `purchase_lines`.
- A payment and a return each reference exactly one of the sales side or the purchase side.
- `stock_movements` and `audit_logs`: the application's database user has no `UPDATE` or `DELETE` rights.
- Prisma's schema cannot express every check, so add them in SQL migrations.

### Indexes

- `stock_movements(product_id, warehouse_id, created_at)`
- `sales(status, completed_at)`
- `sale_lines(product_id)`
- `purchase_orders(supplier_id, status)`
- Foreign keys used in joins

### Locking and costing

```sql
SELECT * FROM stock_levels
WHERE warehouse_id = $1 AND product_id = ANY($2)
ORDER BY product_id
FOR UPDATE;
```

- Invoice numbers come from a locked `document_counters` row in the same transaction.
- Weighted average cost, updated on receipt while the product row is locked:
  `(totalOnHand × averageCost + receivedQty × unitCost) / (totalOnHand + receivedQty)`

---

## 7. Coding standards

### TypeScript

- `strict` mode on. No `any`; use `unknown` and narrow it.
- Validate all external input with Zod or DTOs.
- Use a decimal library for money and quantities, never JavaScript floats.
- ESLint and Prettier run in CI.

### Naming

| Item | Style | Example |
|---|---|---|
| Variables, functions | camelCase | `completeSale` |
| Components, classes, types | PascalCase | `SaleForm` |
| Component files | PascalCase | `SaleForm.tsx` |
| Other files | kebab-case | `sales.service.ts` |
| Constants | UPPER_SNAKE_CASE | `REVIEW_DAYS` |
| Tables, columns | snake_case | `sale_lines` |

### Code

- A function does one job; prefer early returns.
- Comments explain why, not what.
- No business rules in controllers or React components.
- No secrets in the repository; keep an `.env.example`.
- Log with a request ID, and never log passwords or tokens.

### Testing

| Level | Covers |
|---|---|
| Unit | Calculations and state rules |
| Integration | Transactions against real PostgreSQL, including concurrent sales |
| End to end | Login, receive goods, complete sale, reorder |

Every business rule (BR-01 to BR-09) has at least one test.

### Git

- Short-lived branches: `feat/sales-returns`, `fix/stock-rounding`.
- Conventional Commits: `feat(sales): add partial payments`.
- Merge by pull request after lint, type check, tests and build pass.
- Migrations are committed, and never edited after release.

**Definition of done:** requirement met, permissions checked, tests passing, errors and empty states handled, documentation updated.
