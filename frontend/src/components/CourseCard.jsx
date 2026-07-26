import { BookOpen, PlayCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  const lessonCount =
    course.lessons ||
    course.sections?.reduce(
      (sum, section) => sum + (section.lessons?.length || 0),
      0,
    ) ||
    0;
  const duration =
    course.duration || (course.durationHours ? `${course.durationHours}h` : "");
  const slug = course.slug || course.title?.toLowerCase().replace(/\s+/g, "-");
  const level = course.level || course.difficulty || "Beginner";

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur transition hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] dark:border-slate-800/60 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-[0_20px_60px_rgba(6,182,212,0.1)]">
      <div className="aspect-video bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6 flex items-center justify-center">
        <PlayCircle className="h-12 w-12 text-white/80" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
            {level}
          </span>
          {duration && (
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="h-3 w-3" /> {duration}
            </span>
          )}
        </div>
        <div>
          <h3 className="line-clamp-2 text-base font-bold text-slate-900 dark:text-white">
            {course.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
            {course.description}
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200/50 pt-4 dark:border-slate-800/50">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {lessonCount} lessons
          </span>
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ₹{course.price}
            </span>
            <Link
              to={`/learning/${slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-700"
            >
              Explore <PlayCircle className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
