import { Link } from 'react-router-dom';
import { ArrowRight, Github, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='border-t border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-950/70'>
      <div className='mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8'>
        <div>
          <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>ElectroProject</h3>
          <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>A modern engineering marketplace for components, kits, learning, 3D printing, and custom services.</p>
        </div>
        <div>
          <h4 className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300'>Explore</h4>
          <ul className='mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400'>
            <li><Link to='/shop' className='hover:text-blue-600'>Shop</Link></li>
            <li><Link to='/learning' className='hover:text-blue-600'>Learning</Link></li>
            <li><Link to='/services' className='hover:text-blue-600'>Services</Link></li>
            <li><Link to='/projects' className='hover:text-blue-600'>Projects</Link></li>
            <li><Link to='/blog' className='hover:text-blue-600'>Blog</Link></li>
            <li><Link to='/community' className='hover:text-blue-600'>Community</Link></li>
            <li><Link to='/3d-printing' className='hover:text-blue-600'>3D Printing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300'>Support</h4>
          <ul className='mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400'>
            <li><Link to='/about' className='hover:text-blue-600'>About</Link></li>
            <li><Link to='/contact' className='hover:text-blue-600'>Contact</Link></li>
            <li><Link to='/policies/shipping' className='hover:text-blue-600'>Shipping</Link></li>
            <li><Link to='/policies/returns' className='hover:text-blue-600'>Returns</Link></li>
            <li><Link to='/policies/privacy' className='hover:text-blue-600'>Privacy</Link></li>
            <li><Link to='/policies/terms' className='hover:text-blue-600'>Terms</Link></li>
          </ul>
        </div>
        <div>
          <h4 className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300'>Stay Connected</h4>
          <div className='mt-4 flex gap-3'>
            <a className='rounded-full border border-slate-300 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300' href='https://github.com' target='_blank' rel='noreferrer'><Github className='h-4 w-4' /></a>
            <a className='rounded-full border border-slate-300 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300' href='https://instagram.com' target='_blank' rel='noreferrer'><Instagram className='h-4 w-4' /></a>
            <a className='rounded-full border border-slate-300 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300' href='https://linkedin.com' target='_blank' rel='noreferrer'><Linkedin className='h-4 w-4' /></a>
          </div>
          <Link to='/register' className='mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-cyan-500/20'>
            Join ElectroProject <ArrowRight className='h-4 w-4' />
          </Link>
        </div>
      </div>
    </footer>
  );
}
