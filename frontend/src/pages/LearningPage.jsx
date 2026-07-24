import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BookOpen, Download, PlayCircle, Sparkles } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Breadcrumb from '../components/Breadcrumb';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import useSiteVisibility from '../hooks/useSiteVisibility';

const resources = ['Firmware templates', 'Schematics & PCB notes', 'STL files', 'Project reports'];

export default function LearningPage() {
  const [search, setSearch] = useState('');
  const { coursesPageVisible, isLoading: visibilityLoading } = useSiteVisibility();

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['courses', search],
    enabled: !visibilityLoading && coursesPageVisible,
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      const { data } = await api.get('/learning', { params });
      return data.courses;
    },
  });

  if (visibilityLoading) return <LoadingSpinner />;
  if (!coursesPageVisible) return <Navigate to='/not-found' replace />;

  return (
    <div className='space-y-8'>
      <SEO title='Learning' description='Structured engineering courses, tutorials, and downloadable resources.' path='/learning' />
      <Breadcrumb items={[{ label: 'Learning' }]} />
      <div className='rounded-[2rem] border border-slate-200 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-white p-8 shadow-sm dark:border-slate-800 dark:from-blue-900/30 dark:to-slate-900'>
        <p className='text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500'>Learning</p>
        <h1 className='mt-3 text-3xl font-semibold text-slate-900 dark:text-white'>Learn, build, and ship smarter products.</h1>
        <p className='mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400'>Access structured courses, tutorials, project guides, and engineering resources from one place.</p>
        <input
          className='mt-6 w-full max-w-md rounded-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800'
          placeholder='Search courses'
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <SectionTitle eyebrow='Courses' title='Structured learning for hardware and software teams' description='Follow guided cohorts with modules, downloads, certificates, and progress tracking.' />

      {isLoading ? (
        <LoadingSpinner />
      ) : courses.length === 0 ? (
        <EmptyState title='No courses found' description='Check back soon for new learning content.' />
      ) : (
        <div className='grid gap-6 md:grid-cols-3'>
          {courses.map((course) => {
            const lessonCount = course.sections?.reduce((sum, section) => sum + (section.lessons?.length || 0), 0) || 0;
            return (
              <div key={course._id} className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
                <div className='flex items-center gap-3 text-blue-600'>
                  <PlayCircle className='h-5 w-5' />
                  <span className='text-sm font-medium uppercase tracking-[0.2em]'>Course</span>
                </div>
                <h2 className='mt-4 text-xl font-semibold text-slate-900 dark:text-white'>{course.title}</h2>
                <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Level: {course.difficulty}</p>
                <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Duration: {course.durationHours}h</p>
                <p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>Lessons: {lessonCount}</p>
                <div className='mt-6 flex items-center justify-between'>
                  <span className='text-lg font-semibold text-slate-900 dark:text-white'>${course.price}</span>
                  <Link to={`/learning/${course.slug}`} className='inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200'>
                    <BookOpen className='h-4 w-4' /> Start Learning
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
        <div className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <div className='flex items-center gap-3 text-cyan-500'>
            <Sparkles className='h-5 w-5' />
            <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>New downloads</h2>
          </div>
          <p className='mt-3 text-slate-600 dark:text-slate-400'>Download project templates, STL files, schematics, and reports prepared for engineers and students.</p>
          <div className='mt-6 grid gap-3 sm:grid-cols-2'>
            {resources.map((resource) => (
              <div key={resource} className='rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200'>{resource}</div>
            ))}
          </div>
        </div>
        <div className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
          <div className='flex items-center gap-3 text-blue-600'>
            <Download className='h-5 w-5' />
            <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>Certificates and progress</h2>
          </div>
          <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>Learners can track completion, unlock certificates, and continue from the exact module they left off.</p>
        </div>
      </div>
    </div>
  );
}
