import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import Breadcrumb from '../components/Breadcrumb';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import SEO from '../components/SEO';
import api from '../services/api';

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data } = await api.get('/projects');
      return data.projects;
    },
  });

  return (
    <div className='space-y-10'>
      <SEO title='Projects' description='Explore engineering project gallery and community-built solutions.' path='/projects' />
      <Breadcrumb items={[{ label: 'Projects' }]} />
      <SectionTitle eyebrow='Projects' title='Engineering project gallery' description='Discover community-built solutions, open-source kits, and practical project references.' centered />
      {isLoading ? (
        <LoadingSpinner />
      ) : projects.length === 0 ? (
        <EmptyState title='No projects yet' description='Community projects will appear here.' />
      ) : (
        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
          {projects.map((project, index) => (
            <motion.div key={project._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
              <Link to={`/projects/${project.slug}`} className='block rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
                <p className='text-sm font-medium uppercase tracking-[0.2em] text-cyan-500'>{project.category}</p>
                <h3 className='mt-3 text-xl font-semibold text-slate-900 dark:text-white'>{project.title}</h3>
                <p className='mt-2 text-sm text-slate-600 dark:text-slate-400'>{project.shortDescription || project.description}</p>
                <div className='mt-4 flex items-center justify-between text-sm text-slate-500'>
                  <span>{project.difficulty}</span>
                  {project.estimatedCost ? <span>₹{project.estimatedCost}</span> : null}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
