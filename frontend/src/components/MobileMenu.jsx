import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, User, ShoppingCart } from 'lucide-react';
import { useAuthContext } from '../contexts/AuthContext';
import { useCart } from '../hooks/useCart';
import useSiteVisibility from '../hooks/useSiteVisibility';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/learning', label: 'Learning' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/projects', label: 'Projects' },
  { to: '/community', label: 'Community' },
  { to: '/3d-printing', label: '3D Printing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { user, setUser } = useAuthContext();
  const { itemCount } = useCart();
  const { blogPageVisible, coursesPageVisible } = useSiteVisibility();
  const visibleLinks = links.filter((link) => {
    if (link.to === '/blog') return blogPageVisible;
    if (link.to === '/learning') return coursesPageVisible;
    return true;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setOpen(false);
  };

  return (
    <div className='lg:hidden'>
      <button
        type='button'
        aria-label='Toggle menu'
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className='rounded-full border border-slate-300 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200'
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open ? (
        <div className='absolute left-4 right-4 top-20 z-50 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900'>
          <div className='flex flex-col gap-3'>
            {visibleLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className='text-sm font-medium text-slate-700 dark:text-slate-200'>
                {link.label}
              </Link>
            ))}
            <Link to='/cart' onClick={() => setOpen(false)} className='inline-flex items-center gap-2 text-sm font-medium text-blue-600'>
              <ShoppingCart className='h-4 w-4' /> Cart ({itemCount})
            </Link>
            {user ? (
              <>
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  onClick={() => setOpen(false)}
                  className='inline-flex items-center gap-2 text-sm font-medium'
                >
                  <User className='h-4 w-4' /> {user.role === 'admin' ? 'Admin panel' : 'My account'}
                </Link>
                <button type='button' onClick={handleLogout} className='inline-flex items-center gap-2 text-left text-sm text-rose-500'><LogOut className='h-4 w-4' /> Sign out</button>
              </>
            ) : (
              <Link to='/login' onClick={() => setOpen(false)} className='text-sm font-medium text-blue-600'>Sign in</Link>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
