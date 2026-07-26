import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import api from "../services/api";
import Breadcrumb from "../components/Breadcrumb";
import CourseCard from "../components/CourseCard";
import SEO from "../components/SEO";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import useSiteVisibility from "../hooks/useSiteVisibility";

export default function LearningPage() {
  const [search, setSearch] = useState("");
  const { coursesPageVisible, isLoading: visibilityLoading } =
    useSiteVisibility();

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ["courses", search],
    enabled: !visibilityLoading && coursesPageVisible,
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      const { data } = await api.get("/learning", { params });
      return data.courses;
    },
  });

  if (visibilityLoading) return <LoadingSpinner />;
  if (!coursesPageVisible) return <Navigate to="/not-found" replace />;

  return (
    <div className="space-y-8">
      <SEO
        title="Learning"
        description="Structured engineering courses, tutorials, and downloadable resources."
        path="/learning"
      />
      <Breadcrumb items={[{ label: "Learning" }]} />

      <div className="rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              COURSES
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              Learn, Build & Master Electronics
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Access structured courses, tutorials, project guides, and
              engineering resources from one place.
            </p>
          </div>
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
              placeholder="Search courses..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : courses.length === 0 ? (
        <EmptyState
          title="No courses found"
          description="Check back soon for new learning content."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
