import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import CourseCard, { CourseCardSkeleton } from '../../components/CourseCard';

const CATEGORIES = ['All', 'Computer Science', 'Mathematics', 'Physics'];
const DAYS = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function BrowseCourses() {
  const { user, updateUserCourses } = useAuth();
  const { courses, registerCourse, hasScheduleConflict } = useCourses();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [day, setDay] = useState('All');
  const [loading, setLoading] = useState(true);

  // Simulate initial load
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const registeredIds = user?.registeredCourses || [];

  const filtered = useMemo(() => courses.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || c.category === category;
    const matchDay = day === 'All' || c.schedule.day === day;
    return matchSearch && matchCat && matchDay;
  }), [courses, search, category, day]);

  const handleRegister = (courseId) => {
    const result = registerCourse(courseId, user.id, registeredIds);
    if (result.success) {
      updateUserCourses(user.id, courseId);
      toast.success('Registration Successful! Course added to your schedule.');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Browse Courses</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Find and register for courses that fit your schedule</p>
      </div>

      {/* Search & Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by course name, code, or instructor..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="input-field pl-9 pr-8 appearance-none cursor-pointer min-w-[160px]">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <select value={day} onChange={e => setDay(e.target.value)}
            className="input-field pr-8 appearance-none cursor-pointer min-w-[130px]">
            {DAYS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {!loading && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{filtered.length}</span> courses
            {registeredIds.length > 0 && (
              <span> · <span className="text-green-600 dark:text-green-400 font-semibold">{registeredIds.length} registered</span></span>
            )}
          </p>
        </div>
      )}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <CourseCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <BookOpen className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">No courses found</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Try adjusting your search or filters.</p>
          <button
            onClick={() => { setSearch(''); setCategory('All'); setDay('All'); }}
            className="btn-secondary text-sm"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              isRegistered={registeredIds.includes(course.id)}
              onRegister={handleRegister}
              hasConflict={!registeredIds.includes(course.id) && hasScheduleConflict(course, registeredIds, courses)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
