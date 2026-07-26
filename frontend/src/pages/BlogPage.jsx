import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import BlogCard from "../components/BlogCard";
import Breadcrumb from "../components/Breadcrumb";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import { Search } from "lucide-react";
import { Navigate } from "react-router-dom";
import api from "../services/api";
import SEO from "../components/SEO";
import useSiteVisibility from "../hooks/useSiteVisibility";

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const { blogPageVisible, isLoading: visibilityLoading } = useSiteVisibility();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["blog", search],
    enabled: !visibilityLoading && blogPageVisible,
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      const { data } = await api.get("/blog", { params });
      return data.posts;
    },
  });

  if (visibilityLoading) return <LoadingSpinner />;
  if (!blogPageVisible) return <Navigate to="/not-found" replace />;

  return (
    <div className="space-y-8">
      <SEO
        title="Blog"
        description="Engineering insights, tutorials, and product updates from ElectroProject."
        path="/blog"
      />
      <Breadcrumb items={[{ label: "Blog" }]} />

      <div className="rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              INSIGHTS
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              Latest Engineering Insights
            </h1>
          </div>
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
              placeholder="Search articles..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : posts.length === 0 ? (
        <EmptyState
          title="No articles found"
          description="Try a different search term."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
