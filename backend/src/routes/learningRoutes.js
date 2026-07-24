import express from 'express';
import { createCourse, deleteCourse, getAllCourses, getCourseBySlug, getCourses, updateCourse } from '../controllers/learningController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCourses);
router.get('/admin/all', requireAuth, requireAdmin, getAllCourses);
router.get('/:slug', getCourseBySlug);
router.post('/', requireAuth, requireAdmin, createCourse);
router.put('/:id', requireAuth, requireAdmin, updateCourse);
router.delete('/:id', requireAuth, requireAdmin, deleteCourse);

export default router;
