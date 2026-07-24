import { Project } from '../models/Project.js';
import { escapeRegex } from '../utils/regex.js';

export const getProjects = async (req, res, next) => {
  try {
    const { category, difficulty, featured, search } = req.query;
    const filter = { status: 'published' };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (featured === 'true') filter.featured = true;
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

    const projects = await Project.find(filter).sort({ createdAt: -1 }).populate('author', 'name');
    res.json({ success: true, projects });
  } catch (error) {
    next(error);
  }
};

export const getProjectBySlug = async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, status: 'published' }).populate('author', 'name');
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    project.views += 1;
    await project.save();
    res.json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, author: req.user.id });
    res.status(201).json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, project });
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
};
