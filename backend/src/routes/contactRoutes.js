import express from 'express';
import multer from 'multer';
import { createRole, getDashboardAnalytics, getSiteSettings, listContactMessages, listLogs, listRoles, submitContactForm, subscribeNewsletter, updateContactMessageStatus, uploadMedia, upsertSiteSetting } from '../controllers/contactController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/', limits: { fileSize: 5 * 1024 * 1024 } });

router.post('/contact', submitContactForm);
router.post('/newsletter', subscribeNewsletter);
router.get('/settings', getSiteSettings);
router.post('/settings', requireAuth, requireAdmin, upsertSiteSetting);
router.get('/roles', requireAuth, requireAdmin, listRoles);
router.post('/roles', requireAuth, requireAdmin, createRole);
router.get('/logs', requireAuth, requireAdmin, listLogs);
router.get('/analytics', requireAuth, requireAdmin, getDashboardAnalytics);
router.get('/contact-messages', requireAuth, requireAdmin, listContactMessages);
router.put('/contact-messages/:id', requireAuth, requireAdmin, updateContactMessageStatus);
router.post('/media', requireAuth, requireAdmin, upload.single('file'), uploadMedia);

export default router;
