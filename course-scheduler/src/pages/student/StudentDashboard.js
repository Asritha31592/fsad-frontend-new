import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Clock, TrendingUp, ArrowRight, Mail, MapPin, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { DAYS_ORDER } from '../../data/mockData';

function RegisteredCourseRow({ course, counselor }) {
  return (
    <div className="card p-5 hover:shadow-md transition-shadow">
      {/* Course header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="blue">{course.code}</Badge>
            <Badge variant="green">Registered</Badge>
            <Badge variant="purple">{course.credits} credits</Badge>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white">{course.name}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{course.description}</p>
        </div>
      </div>

      {/* Schedule */}
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <Clock className="h-4 w-4 text-primary-500 flex-shrink-0" />
        <span className="font-medium">{course.schedule.day}</span>
        <span className="text-gray-400">·</span>
        <span>{course.schedule.startTime} – {course.schedule.endTime}</span>
      </div>

      {/* Counselor details */}
      {counselor && (
        <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" /> Counselor Details
          </p>
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {counselor.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0 space-y-1">
              <p className="font-semibold text-gray-900 dark:text-white text-sm">{counselor.name}</p>
              <p className="text-xs text-primary-600 dark:text-primary-400">{counselor.department}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <Mail className="h-3 w-3" /> {counselor.email}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <MapPin className="h-3 w-3" /> {counselor.office}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const { courses, getCounselorById } = useCourses();
  const registered = courses.filter(c => (user?.registeredCourses || []).includes(c.id));
  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  const upcomingToday = registered.filter(c => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return c.schedule.day === today;
  });

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Good morning, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Here's your academic overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen}   label="Enrolled Courses"  value={registered.length}              color="blue"   />
        <StatCard icon={TrendingUp} label="Total Credits"     value={totalCredits}                   color="purple" />
        <StatCard icon={Calendar}   label="Classes Today"     value={upcomingToday.length}           color="green"  />
        <StatCard icon={Clock}      label="Available Courses" value={courses.length - registered.length} color="orange" />
      </div>

      {/* Weekly Overview */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Weekly Overview</h2>
          <Link to="/student/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
            Add Courses <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="space-y-2">
          {DAYS_ORDER.map(day => {
            const dayCourses = registered.filter(c => c.schedule.day === day);
            return (
              <div key={day} className="flex items-start gap-3">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 w-10 pt-1 flex-shrink-0">{day.slice(0, 3)}</span>
                <div className="flex-1 flex flex-wrap gap-1.5">
                  {dayCourses.length === 0
                    ? <span className="text-xs text-gray-300 dark:text-gray-600 italic">No classes</span>
                    : dayCourses.map(c => (
                      <span key={c.id} className="text-xs bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 px-2 py-1 rounded-md font-medium">
                        {c.code} · {c.schedule.startTime}
                      </span>
                    ))
                  }
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* My Registered Courses — full detail section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">My Registered Courses</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {registered.length === 0
                ? 'You have not registered for any courses yet.'
                : `${registered.length} course${registered.length !== 1 ? 's' : ''} · ${totalCredits} total credits`}
            </p>
          </div>
          <Link to="/student/schedule" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
            View Schedule <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {registered.length === 0 ? (
          <div className="card p-14 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl mb-4">
              <BookOpen className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">No courses registered yet</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Browse available courses and register to get started.</p>
            <Link to="/student/courses" className="btn-primary text-sm inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {registered.map(course => (
              <RegisteredCourseRow
                key={course.id}
                course={course}
                counselor={getCounselorById(course.counselorId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
