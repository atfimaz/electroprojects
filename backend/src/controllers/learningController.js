import { LearningCourse } from '../models/LearningCourse.js';
import { SiteSetting } from '../models/Contact.js';
import { escapeRegex } from '../utils/regex.js';

const isCoursesPublic = async () => {
  const setting = await SiteSetting.findOne({ key: 'coursesPageVisible' });
  return setting?.value !== false;
};

export const getCourses = async (req, res, next) => {
  try {
    if (!(await isCoursesPublic())) {
      return res.status(404).json({ success: false, message: 'Courses are not available' });
    }

    const { category, difficulty, featured, search } = req.query;
    const filter = { status: 'published' };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (featured === 'true') filter.featured = true;
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

    const courses = await LearningCourse.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    next(error);
  }
};

export const getAllCourses = async (req, res, next) => {
  try {
    const courses = await LearningCourse.find().sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    next(error);
  }
};

export const getCourseBySlug = async (req, res, next) => {
  try {
    if (!(await isCoursesPublic())) {
      return res.status(404).json({ success: false, message: 'Courses are not available' });
    }

    const course = await LearningCourse.findOne({ slug: req.params.slug, status: 'published' });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, course });
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const course = await LearningCourse.create(req.body);
    res.status(201).json({ success: true, course });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const course = await LearningCourse.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, course });
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const course = await LearningCourse.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, message: 'Course deleted' });
  } catch (error) {
    next(error);
  }
};
