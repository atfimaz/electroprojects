import express from 'express';
import { createPrintRequest, createServiceRequest, createSupportTicket, getAllPrintRequests, getAllServiceRequests, getAnalytics, getMyPrintRequests, getMyServiceRequests, getMyTickets, getNotifications, markNotificationRead, updatePrintRequestStatus, updateServiceRequestStatus } from '../controllers/serviceController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/service-requests', requireAuth, createServiceRequest);
router.post('/print-requests', requireAuth, createPrintRequest);
router.get('/service-requests', requireAuth, getMyServiceRequests);
router.get('/print-requests', requireAuth, getMyPrintRequests);
router.get('/admin/service-requests', requireAuth, requireAdmin, getAllServiceRequests);
router.get('/admin/print-requests', requireAuth, requireAdmin, getAllPrintRequests);
router.put('/service-requests/:id/status', requireAuth, requireAdmin, updateServiceRequestStatus);
router.put('/print-requests/:id/status', requireAuth, requireAdmin, updatePrintRequestStatus);
router.post('/support-tickets', requireAuth, createSupportTicket);
router.get('/support-tickets', requireAuth, getMyTickets);
router.get('/notifications', requireAuth, getNotifications);
router.put('/notifications/:id/read', requireAuth, markNotificationRead);
router.get('/analytics', requireAuth, requireAdmin, getAnalytics);

export default router;
