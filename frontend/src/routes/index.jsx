import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import HomePage from '../pages/HomePage';
import ShopPage from '../pages/ShopPage';
import ProductPage from '../pages/ProductPage';
import LearningPage from '../pages/LearningPage';
import LearningDetailPage from '../pages/LearningDetailPage';
import ServicesPage from '../pages/ServicesPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import DashboardOrdersPage from '../pages/DashboardOrdersPage';
import DashboardCoursesPage from '../pages/DashboardCoursesPage';
import DashboardServicesPage from '../pages/DashboardServicesPage';
import DashboardBlogPage from '../pages/DashboardBlogPage';
import DashboardUsersPage from '../pages/DashboardUsersPage';
import DashboardSettingsPage from '../pages/DashboardSettingsPage';
import ProjectsPage from '../pages/ProjectsPage';
import ProjectDetailPage from '../pages/ProjectDetailPage';
import BlogPage from '../pages/BlogPage';
import BlogDetailPage from '../pages/BlogDetailPage';
import ThreeDPrintingPage from '../pages/3DPrintingPage';
import CommunityPage from '../pages/CommunityPage';
import CommunityQuestionPage from '../pages/CommunityQuestionPage';
import DashboardContactPage from '../pages/DashboardContactPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import AdminProductsPage from '../pages/AdminProductsPage';
import CheckoutPage from '../pages/CheckoutPage';
import CartPage from '../pages/CartPage';
import ServicesDetailsPage from '../pages/ServicesDetailsPage';
import PoliciesPage from '../pages/PoliciesPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/product/:slug' element={<ProductPage />} />
        <Route path='/learning' element={<LearningPage />} />
        <Route path='/learning/:slug' element={<LearningDetailPage />} />
        <Route path='/services' element={<ServicesPage />} />
        <Route path='/services/:slug' element={<ServicesDetailsPage />} />
        <Route path='/projects' element={<ProjectsPage />} />
        <Route path='/projects/:slug' element={<ProjectDetailPage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/blog/:slug' element={<BlogDetailPage />} />
        <Route path='/3d-printing' element={<ThreeDPrintingPage />} />
        <Route path='/community' element={<CommunityPage />} />
        <Route path='/community/:slug' element={<CommunityQuestionPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/checkout' element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path='/policies/shipping' element={<PoliciesPage type='shipping' />} />
        <Route path='/policies/returns' element={<PoliciesPage type='returns' />} />
        <Route path='/policies/privacy' element={<PoliciesPage type='privacy' />} />
        <Route path='/policies/terms' element={<PoliciesPage type='terms' />} />
      </Route>
      <Route path='/login' element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />} />
      <Route path='/dashboard' element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path='/dashboard/orders' element={<ProtectedRoute><DashboardOrdersPage /></ProtectedRoute>} />
      <Route path='/dashboard/courses' element={<ProtectedRoute><DashboardCoursesPage /></ProtectedRoute>} />
      <Route path='/dashboard/services' element={<ProtectedRoute><DashboardServicesPage /></ProtectedRoute>} />
      <Route path='/dashboard/blog' element={<ProtectedRoute adminOnly><DashboardBlogPage /></ProtectedRoute>} />
      <Route path='/dashboard/users' element={<ProtectedRoute adminOnly><DashboardUsersPage /></ProtectedRoute>} />
      <Route path='/dashboard/settings' element={<ProtectedRoute><DashboardSettingsPage /></ProtectedRoute>} />
      <Route path='/dashboard/contact' element={<ProtectedRoute adminOnly><DashboardContactPage /></ProtectedRoute>} />
      <Route path='/admin' element={<ProtectedRoute adminOnly><AdminDashboardPage /></ProtectedRoute>} />
      <Route path='/admin/products' element={<ProtectedRoute adminOnly><AdminProductsPage /></ProtectedRoute>} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
  );
}
