import { ArrowRight, Cpu } from "lucide-react";
import { Link } from "react-router-dom";

export default function KitCard({ kit }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur transition hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] dark:border-slate-800/60 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-[0_20px_60px_rgba(6,182,212,0.1)]">
      <div className="aspect-video bg-gradient-to-br from-cyan-500 to-blue-600 p-6 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
          <Cpu className="h-8 w-8" />
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {kit.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
            {kit.description}
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200/50 pt-4 dark:border-slate-800/50">
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            ₹{kit.price}
          </span>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            Explore <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
