import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, BookOpen, PlayCircle } from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import Breadcrumb from '../components/Breadcrumb';
import useSiteVisibility from '../hooks/useSiteVisibility';

export default function LearningDetailPage() {
  const { slug } = useParams();
  const { coursesPageVisible, isLoading: visibilityLoading } = useSiteVisibility();

  const { data: course, isLoading, isError } = useQuery({
    queryKey: ['course', slug],
    enabled: !visibilityLoading && coursesPageVisible,
    queryFn: async () => {
      const { data } = await api.get(`/learning/${slug}`);
      return data.course;
    },
  });

  if (visibilityLoading) return <LoadingSpinner />;
  if (!coursesPageVisible) return <Navigate to='/not-found' replace />;
  if (isLoading) return <LoadingSpinner />;

  if (isError || !course) {
    return (
      <div className="text-center">
        <p className="text-slate-600 dark:text-slate-400">Course not found.</p>
        <Link to="/learning" className="mt-4 inline-flex text-blue-600">Back to learning</Link>
      </div>
    );
  }

  const lessonCount = course.sections?.reduce((sum, section) => sum + (section.lessons?.length || 0), 0) || 0;

  return (
    <div className="space-y-8">
      <Breadcrumb items={[{ label: 'Learning', to: '/learning' }, { label: course.title }]} />
      <SEO title={course.title} description={course.description} />
      <Link to="/learning" className="inline-flex items-center gap-2 text-sm text-blue-600">
        <ArrowLeft className="h-4 w-4" /> Back to courses
      </Link>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500">{course.difficulty}</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{course.title}</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">{course.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4" /> {lessonCount} lessons</span>
            <span>{course.durationHours}h total</span>
            <span>Instructor: {course.instructor}</span>
          </div>
          {course.sections?.length > 0 ? (
            <div className="mt-8 space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Curriculum</h2>
              {course.sections.map((section) => (
                <div key={section._id || section.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{section.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {section.lessons?.map((lesson) => (
                      <li key={lesson._id || lesson.title} className="flex items-center gap-2">
                        <PlayCircle className="h-4 w-4 text-blue-600" /> {lesson.title}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-3xl font-semibold text-slate-900 dark:text-white">${course.price}</p>
          <button type="button" className="mt-6 w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white">
            Enroll now
          </button>
          {course.certificateEligible ? (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Certificate included upon completion.</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
