import { BlogPost } from '../models/BlogPost.js';
import { SiteSetting } from '../models/Contact.js';
import { escapeRegex } from '../utils/regex.js';

const isBlogPublic = async () => {
  const setting = await SiteSetting.findOne({ key: 'blogPageVisible' });
  return setting?.value !== false;
};

export const getPosts = async (req, res, next) => {
  try {
    if (!(await isBlogPublic())) {
      return res.status(404).json({ success: false, message: 'Blog is not available' });
    }

    const { category, tag, featured, search } = req.query;
    const filter = { status: 'published' };

    if (category) filter.category = category;
    if (tag) filter.tags = tag;
    if (featured === 'true') filter.featured = true;
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

    const posts = await BlogPost.find(filter).sort({ createdAt: -1 }).populate('author', 'name email');
    res.json({ success: true, posts });
  } catch (error) {
    next(error);
  }
};

export const getAllPosts = async (req, res, next) => {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 }).populate('author', 'name email');
    res.json({ success: true, posts });
  } catch (error) {
    next(error);
  }
};

export const getPostBySlug = async (req, res, next) => {
  try {
    if (!(await isBlogPublic())) {
      return res.status(404).json({ success: false, message: 'Blog is not available' });
    }

    const post = await BlogPost.findOne({ slug: req.params.slug, status: 'published' }).populate('author', 'name email');
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    post.views += 1;
    await post.save();
    res.json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

export const createPost = async (req, res, next) => {
  try {
    const post = await BlogPost.create({ ...req.body, author: req.user.id });
    res.status(201).json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const isAuthor = post.author.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';
    if (!isAuthor && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this post' });
    }

    Object.assign(post, req.body);
    await post.save();
    res.json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, message: 'Post deleted' });
  } catch (error) {
    next(error);
  }
};

export const toggleLike = async (req, res, next) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    const hasLiked = post.likes.includes(req.user.id);
    post.likes = hasLiked ? post.likes.filter((id) => id.toString() !== req.user.id) : [...post.likes, req.user.id];
    await post.save();
    res.json({ success: true, liked: !hasLiked, likes: post.likes.length });
  } catch (error) {
    next(error);
  }
};

export const addComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    post.comments.push({ author: req.user.id, content });
    await post.save();
    res.status(201).json({ success: true, comment: post.comments[post.comments.length - 1] });
  } catch (error) {
    next(error);
  }
};
