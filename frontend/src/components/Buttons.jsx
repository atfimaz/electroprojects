import { motion } from "framer-motion";

export const PrimaryButton = ({ children, className = "", ...props }) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-700 ${className}`}
    {...props}
  >
    {children}
  </motion.button>
);

export const SecondaryButton = ({ children, className = "", ...props }) => (
  <button
    className={`rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const OutlineButton = ({ children, className = "", ...props }) => (
  <button
    className={`rounded-full border border-blue-600 px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50 dark:border-cyan-600 dark:text-cyan-400 dark:hover:bg-cyan-600/10 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const GhostButton = ({ children, className = "", ...props }) => (
  <button
    className={`rounded-full px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 ${className}`}
    {...props}
  >
    {children}
  </button>
);
