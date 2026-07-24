import { Answer, Bookmark, ProjectShowcase, Question, Reply, Report } from '../models/Community.js';
import { escapeRegex } from '../utils/regex.js';

export const getQuestions = async (req, res, next) => {
  try {
    const { search, tag } = req.query;
    const filter = {};
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };
    if (tag) filter.tags = tag;

    const questions = await Question.find(filter).sort({ createdAt: -1 }).populate('author', 'name');
    res.json({ success: true, questions });
  } catch (error) {
    next(error);
  }
};

export const getQuestionBySlug = async (req, res, next) => {
  try {
    const question = await Question.findOne({ slug: req.params.slug }).populate('author', 'name').populate('answers.author', 'name');
    if (!question) return res.status(404).json({ success: false, message: 'Question not found' });
    question.views += 1;
    await question.save();
    res.json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

export const createQuestion = async (req, res, next) => {
  try {
    const slug = req.body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      + `-${Date.now()}`;
    const question = await Question.create({ ...req.body, slug, author: req.user.id });
    res.status(201).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

export const createAnswer = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ success: false, message: 'Question not found' });
    question.answers.push({ author: req.user.id, body: req.body.body });
    await question.save();
    res.status(201).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

export const createReply = async (req, res, next) => {
  try {
    const reply = await Reply.create({ author: req.user.id, body: req.body.body, parentAnswer: req.params.answerId });
    res.status(201).json({ success: true, reply });
  } catch (error) {
    next(error);
  }
};

export const getShowcases = async (_req, res, next) => {
  try {
    const showcases = await ProjectShowcase.find({}).sort({ createdAt: -1 }).populate('author', 'name');
    res.json({ success: true, showcases });
  } catch (error) {
    next(error);
  }
};

export const createShowcase = async (req, res, next) => {
  try {
    const showcase = await ProjectShowcase.create({ ...req.body, author: req.user.id });
    res.status(201).json({ success: true, showcase });
  } catch (error) {
    next(error);
  }
};

export const addBookmark = async (req, res, next) => {
  try {
    const bookmark = await Bookmark.create({ user: req.user.id, targetType: req.body.targetType, targetId: req.body.targetId });
    res.status(201).json({ success: true, bookmark });
  } catch (error) {
    next(error);
  }
};

export const reportContent = async (req, res, next) => {
  try {
    const report = await Report.create({ reporter: req.user.id, ...req.body });
    res.status(201).json({ success: true, report });
  } catch (error) {
    next(error);
  }
};
