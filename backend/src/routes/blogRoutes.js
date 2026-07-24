import express from 'express';
import { addComment, createPost, deletePost, getAllPosts, getPostBySlug, getPosts, toggleLike, updatePost } from '../controllers/blogController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPosts);
router.get('/admin/all', requireAuth, requireAdmin, getAllPosts);
router.get('/:slug', getPostBySlug);
router.post('/', requireAuth, requireAdmin, createPost);
router.put('/:id', requireAuth, requireAdmin, updatePost);
router.delete('/:id', requireAuth, requireAdmin, deletePost);
router.post('/:id/like', requireAuth, toggleLike);
router.post('/:id/comments', requireAuth, addComment);

export default router;
