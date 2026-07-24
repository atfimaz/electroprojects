import express from 'express';
import { addToCart, applyCoupon, clearCart, getCart, removeCartItem, updateCartItem } from '../controllers/cartController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, getCart);
router.post('/add', requireAuth, addToCart);
router.put('/items/:itemId', requireAuth, updateCartItem);
router.delete('/items/:itemId', requireAuth, removeCartItem);
router.delete('/clear', requireAuth, clearCart);
router.post('/coupon', requireAuth, applyCoupon);

export default router;
