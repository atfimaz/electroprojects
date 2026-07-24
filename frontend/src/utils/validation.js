import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const checkoutSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  zip: z.string().min(3, 'ZIP code is required'),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const serviceRequestSchema = z.object({
  serviceType: z.string().min(1),
  description: z.string().min(10, 'Please describe your requirement'),
  budget: z.number().min(0).optional(),
  timeline: z.string().optional(),
});

export const printRequestSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  material: z.string().min(2, 'Material is required'),
  color: z.string().optional(),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  notes: z.string().optional(),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().optional(),
  comment: z.string().min(5, 'Review must be at least 5 characters'),
});

export const newsletterSchema = z.object({
  email: z.string().email('Enter a valid email'),
});
