import { ArrowRight, Clock3, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  const readTime = post.readingTime || post.readTime || 5;
  const slug = post.slug || post.title?.toLowerCase().replace(/\s+/g, "-");
  const date = post.date || post.createdAt;
  const dateStr = date
    ? new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur transition hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] dark:border-slate-800/60 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-[0_20px_60px_rgba(6,182,212,0.1)]">
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex gap-3 text-xs font-semibold text-slate-600 dark:text-slate-400">
          {dateStr && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {dateStr}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock3 className="h-3 w-3" /> {readTime} min read
          </span>
        </div>
        <div>
          <h3 className="line-clamp-2 text-base font-bold text-slate-900 dark:text-white">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
            {post.excerpt || post.description}
          </p>
        </div>
        <Link
          to={`/blog/${slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
        >
          Read article <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
