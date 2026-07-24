import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import Breadcrumb from '../components/Breadcrumb';

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const { data: project, isLoading, isError } = useQuery({
    queryKey: ['project', slug],
    queryFn: async () => {
      const { data } = await api.get(`/projects/${slug}`);
      return data.project;
    },
  });

  if (isLoading) return <LoadingSpinner />;

  if (isError || !project) {
    return (
      <div className="text-center">
        <p className="text-slate-600 dark:text-slate-400">Project not found.</p>
        <Link to="/projects" className="mt-4 inline-flex text-blue-600">Back to projects</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Breadcrumb items={[{ label: 'Projects', to: '/projects' }, { label: project.title }]} />
      <SEO title={project.title} description={project.shortDescription || project.description} />
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-blue-600">
        <ArrowLeft className="h-4 w-4" /> Back to projects
      </Link>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500">{project.category}</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{project.title}</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
          <span>Difficulty: {project.difficulty}</span>
          {project.estimatedCost ? <span>Est. cost: ${project.estimatedCost}</span> : null}
          {project.author?.name ? <span>By {project.author.name}</span> : null}
        </div>
        {project.componentsUsed?.length > 0 ? (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Components used</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.componentsUsed.map((component) => (
                <span key={component} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300">{component}</span>
              ))}
            </div>
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-4">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white">
              View on GitHub <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
              Live demo <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
