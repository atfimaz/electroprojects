import { BookOpen, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  const lessonCount = course.lessons
    || course.sections?.reduce((sum, section) => sum + (section.lessons?.length || 0), 0)
    || 0;
  const duration = course.duration || (course.durationHours ? `${course.durationHours}h` : '');
  const slug = course.slug || course.title?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900'>
      <div className='flex items-center justify-between'>
        <span className='rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'>{course.level || course.difficulty}</span>
        {duration ? <span className='text-sm text-slate-500'>{duration}</span> : null}
      </div>
      <h3 className='mt-5 text-xl font-semibold text-slate-900 dark:text-white'>{course.title}</h3>
      <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>{course.description}</p>
      <div className='mt-6 flex items-center gap-3 text-sm text-slate-500'>
        <BookOpen size={16} />
        <span>{lessonCount} lessons</span>
      </div>
      <div className='mt-6 flex items-center justify-between'>
        <span className='text-sm font-semibold text-slate-700 dark:text-slate-200'>${course.price}</span>
        <Link to={`/learning/${slug}`} className='inline-flex items-center gap-2 text-sm font-semibold text-cyan-600'>Watch <PlayCircle size={16} /></Link>
      </div>
    </div>
  );
}
