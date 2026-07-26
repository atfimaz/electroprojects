import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <SEO
        title="Not Found"
        description="The requested page could not be found."
      />
      <div className="rounded-[2rem] border border-white/10 bg-white/90 p-8 text-center shadow-soft dark:bg-slate-900/80">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 font-semibold text-white"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
