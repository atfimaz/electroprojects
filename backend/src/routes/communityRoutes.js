import express from 'express';
import { addBookmark, createAnswer, createQuestion, createReply, createShowcase, getQuestionBySlug, getQuestions, getShowcases, reportContent } from '../controllers/communityController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/questions', getQuestions);
router.get('/questions/:slug', getQuestionBySlug);
router.post('/questions', requireAuth, createQuestion);
router.post('/questions/:id/answers', requireAuth, createAnswer);
router.post('/answers/:answerId/replies', requireAuth, createReply);
router.get('/showcases', getShowcases);
router.post('/showcases', requireAuth, createShowcase);
router.post('/bookmarks', requireAuth, addBookmark);
router.post('/reports', requireAuth, reportContent);

export default router;
