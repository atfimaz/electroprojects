import express from 'express';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'MakerHub API Documentation',
    endpoints: {
      auth: ['/api/auth/register', '/api/auth/login', '/api/auth/refresh', '/api/auth/me'],
      products: ['/api/products', '/api/products/categories'],
      cart: ['/api/cart', '/api/cart/add', '/api/cart/coupon'],
      orders: ['/api/orders', '/api/orders/my', '/api/orders/verify-payment'],
      services: ['/api/requests/service-requests', '/api/requests/print-requests', '/api/requests/support-tickets'],
      learning: ['/api/learning', '/api/learning/:slug'],
      blog: ['/api/blog', '/api/blog/:slug', '/api/blog/:id/like', '/api/blog/:id/comments'],
      projects: ['/api/projects', '/api/projects/:slug'],
      community: ['/api/community/questions', '/api/community/showcases', '/api/community/bookmarks', '/api/community/reports'],
      site: ['/api/site/contact', '/api/site/newsletter', '/api/site/settings', '/api/site/analytics'],
    },
  });
});

export default router;
