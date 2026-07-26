import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import SEO from "../components/SEO";
import api from "../services/api";

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data } = await api.get("/projects");
      return data.projects;
    },
  });

  return (
    <div className="space-y-8">
      <SEO
        title="Projects"
        description="Explore engineering project gallery and community-built solutions."
        path="/projects"
      />
      <Breadcrumb items={[{ label: "Projects" }]} />

      <div className="rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            PROJECTS
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            Engineering Project Gallery
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Discover community-built solutions, open-source kits, and practical
            project references.
          </p>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Community projects will appear here."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="block overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur transition hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] dark:border-slate-800/60 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-[0_20px_60px_rgba(6,182,212,0.1)]"
              >
                <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950" />
                <div className="space-y-3 p-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {project.category}
                    </p>
                    <h3 className="mt-2 line-clamp-2 text-base font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                      {project.shortDescription || project.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/50 pt-3 dark:border-slate-800/50">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {project.difficulty}
                    </span>
                    {project.estimatedCost && (
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        ₹{project.estimatedCost}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
