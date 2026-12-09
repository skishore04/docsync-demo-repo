# docsync-demo-repo

### Updated SDK / Function Signatures

- `calculateBillingCycle(accountId, planTier, options = {})` in `src/services/billingService.js` — Updated signature and options

### Order API Endpoints

- `GET /api/orders` — Fetch all orders with optional status and pagination filters
- `POST /api/orders` — Create a new customer order
- `PATCH /api/orders/:orderId/cancel` — Cancel an existing order by ID