import { motion } from 'framer-motion';

export const PrimaryButton = ({ children, className = '', ...props }) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`rounded-full bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 ${className}`}
    {...props}
  >
    {children}
  </motion.button>
);

export const SecondaryButton = ({ children, className = '', ...props }) => (
  <button className={`rounded-full border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100 ${className}`} {...props}>
    {children}
  </button>
);
