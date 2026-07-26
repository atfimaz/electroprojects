import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${category.name}`}
      className="group overflow-hidden rounded-2xl border border-slate-200/60 bg-gradient-to-br from-white/70 to-white/50 backdrop-blur transition hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] dark:border-slate-800/60 dark:from-slate-900/70 dark:to-slate-900/50 dark:hover:border-slate-700 dark:hover:shadow-[0_20px_60px_rgba(6,182,212,0.1)]"
    >
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {category.name}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {category.description}
            </p>
          </div>
          <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600 transition group-hover:translate-x-1 dark:text-cyan-400" />
        </div>
      </div>
    </Link>
  );
}
