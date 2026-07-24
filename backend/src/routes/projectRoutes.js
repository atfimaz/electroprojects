import express from 'express';
import { createProject, deleteProject, getProjectBySlug, getProjects, updateProject } from '../controllers/projectController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', requireAuth, createProject);
router.put('/:id', requireAuth, requireAdmin, updateProject);
router.delete('/:id', requireAuth, requireAdmin, deleteProject);

export default router;
