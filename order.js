import express from 'express';

const router = express.Router();

/**
 * GET /api/orders
 * Fetch all orders with optional status and pagination filters.
 */
router.get('/', async (req, res) => {
  const { status = 'all', page = 1, limit = 20 } = req.query;

  res.status(200).json({
    page: Number(page),
    limit: Number(limit),
    status,
    orders: [],
  });
});

/**
 * POST /api/orders
 * Create a new customer order.
 */
router.post('/', async (req, res) => {
  const { customerId, items, currency = 'INR', couponCode = null } = req.body;

  if (!customerId || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      error: 'customerId and a non-empty items array are required.',
    });
  }

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  res.status(201).json({
    orderId: `ord_${Date.now()}`,
    customerId,
    currency,
    couponCode,
    totalAmount,
    status: 'CREATED',
  });
});

/**
 * PATCH /api/orders/:orderId/cancel
 * Cancel an existing order by ID.
 */
router.patch('/:orderId/cancel', async (req, res) => {
  const { orderId } = req.params;
  const { reason = 'Customer requested cancellation' } = req.body;

  res.status(200).json({
    orderId,
    status: 'CANCELLED',
    reason,
  });
});

export default router;
