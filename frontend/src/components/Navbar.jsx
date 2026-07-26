import { Link, NavLink } from 'react-router-dom';
import { LogOut, Menu, ShoppingCart, Sparkles, User } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { useAuthContext } from '../contexts/AuthContext';
import { useCart } from '../hooks/useCart';
import useSiteVisibility from '../hooks/useSiteVisibility';

const navItems = [
  { name: 'Home', to: '/' },
  { name: 'Shop', to: '/shop' },
  { name: 'Learning', to: '/learning' },
  { name: 'Blog', to: '/blog' },
  { name: 'Services', to: '/services' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { user, setUser } = useAuthContext();
  const { itemCount } = useCart();
  const { blogPageVisible, coursesPageVisible } = useSiteVisibility();
  const visibleNavItems = navItems.filter((item) => {
    if (item.to === '/blog') return blogPageVisible;
    if (item.to === '/learning') return coursesPageVisible;
    return true;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <header className='sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80'>
      <nav className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8'>
        <Link to='/' className='flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 transition hover:text-cyan-600 dark:text-white dark:hover:text-cyan-400'>
          <div className='rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 p-2 text-white shadow-lg shadow-cyan-500/20'>
            <Sparkles className='h-5 w-5' />
          </div>
          ElectroProject
        </Link>

        <div className='hidden items-center gap-6 md:flex'>
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `text-sm font-medium transition ${isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className='flex items-center gap-3'>
          {user ? (
            <>
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className='hidden items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200 sm:inline-flex'
              >
                <User className='h-4 w-4' />
                {user.role === 'admin' ? 'Admin' : user.name?.split(' ')[0]}
              </Link>
              <button type='button' onClick={handleLogout} className='hidden rounded-full border border-slate-300 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300 sm:inline-flex'>
                <LogOut className='h-4 w-4' />
              </button>
            </>
          ) : (
            <Link to='/login' className='hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200 sm:inline-flex'>
              Sign In
            </Link>
          )}
          <Link to='/cart' className='inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700'>
            <ShoppingCart className='h-4 w-4' />
            Cart ({itemCount})
          </Link>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
