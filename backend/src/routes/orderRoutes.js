import express from 'express';
import { createCoupon, createOrder, getAllOrders, getCoupons, getMyOrders, getPaymentHistory, paymentWebhook, requestRefund, updateOrderStatus, verifyPayment, cancelOrder } from '../controllers/orderController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', requireAuth, createOrder);
router.get('/my', requireAuth, getMyOrders);
router.get('/', requireAuth, requireAdmin, getAllOrders);
router.put('/:id/status', requireAuth, requireAdmin, updateOrderStatus);
router.put('/:id/cancel', requireAuth, cancelOrder);
router.put('/:id/refund', requireAuth, requestRefund);
router.post('/verify-payment', requireAuth, verifyPayment);
router.post('/webhook', paymentWebhook);
router.get('/payments/history', requireAuth, getPaymentHistory);
router.post('/coupons', requireAuth, requireAdmin, createCoupon);
router.get('/coupons', requireAuth, getCoupons);

export default router;
