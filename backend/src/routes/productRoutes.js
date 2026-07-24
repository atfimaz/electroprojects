import express from 'express';
import { createCategory, createProduct, deleteProduct, getCategories, getProductBySlug, getProducts, updateProduct } from '../controllers/productController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:slug', getProductBySlug);
router.post('/', requireAuth, requireAdmin, createProduct);
router.put('/:id', requireAuth, requireAdmin, updateProduct);
router.delete('/:id', requireAuth, requireAdmin, deleteProduct);
router.post('/categories', requireAuth, requireAdmin, createCategory);

export default router;
