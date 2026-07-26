import { useState } from 'react';
import { LayoutDashboard, ShoppingBag, GraduationCap, Wrench, BookOpen, Users, Settings, Package, Mail, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuthContext } from '../contexts/AuthContext';

const customerLinks = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Orders', to: '/dashboard/orders', icon: ShoppingBag },
  { label: 'Courses', to: '/dashboard/courses', icon: GraduationCap },
  { label: 'Services', to: '/dashboard/services', icon: Wrench },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
];

const adminLinks = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard },
  { label: 'Orders', to: '/dashboard/orders', icon: ShoppingBag },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Courses', to: '/dashboard/courses', icon: GraduationCap },
  { label: 'Services', to: '/dashboard/services', icon: Wrench },
  { label: 'Blog', to: '/dashboard/blog', icon: BookOpen },
  { label: 'Users', to: '/dashboard/users', icon: Users },
  { label: 'Inbox', to: '/dashboard/contact', icon: Mail },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
];

function NavLinks({ links, onNavigate }) {
  return (
    <nav className='space-y-1.5'>
      {links.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/dashboard' || to === '/admin'}
          onClick={onNavigate}
          className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function Sidebar() {
  const { user } = useAuthContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdmin = user?.role === 'admin';
  const links = isAdmin ? adminLinks : customerLinks;

  const content = (
    <>
      <div className='mb-8'>
        <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400'>ElectroProject</p>
        <h2 className='mt-2 text-xl font-semibold text-slate-900 dark:text-white'>
          {isAdmin ? 'Admin panel' : 'My account'}
        </h2>
        {user?.name ? (
          <p className='mt-2 truncate text-sm text-slate-500 dark:text-slate-400'>{user.name}</p>
        ) : null}
      </div>
      <NavLinks links={links} onNavigate={() => setMobileOpen(false)} />
    </>
  );

  return (
    <>
      <button type='button' onClick={() => setMobileOpen(true)} className='mb-2 inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium shadow-sm lg:hidden dark:border-slate-700 dark:bg-slate-900'>
        <Menu className='h-4 w-4' /> Menu
      </button>

      {mobileOpen ? (
        <div className='fixed inset-0 z-50 lg:hidden'>
          <button type='button' className='absolute inset-0 bg-black/50' onClick={() => setMobileOpen(false)} aria-label='Close menu' />
          <aside className='absolute left-0 top-0 h-full w-72 overflow-y-auto border-r border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900'>
            <button type='button' onClick={() => setMobileOpen(false)} className='mb-4 text-slate-500' aria-label='Close sidebar'>
              <X className='h-5 w-5' />
            </button>
            {content}
          </aside>
        </div>
      ) : null}

      <aside className='hidden h-fit w-72 shrink-0 rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 lg:sticky lg:top-6 lg:block'>
        {content}
      </aside>
    </>
  );
}
