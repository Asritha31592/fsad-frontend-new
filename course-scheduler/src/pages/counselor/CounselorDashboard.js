import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Clock, TrendingUp, ArrowRight, CheckCircle, GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';

export default function CounselorDashboard() {
  const { user } = useAuth();
  const { courses, getStudentsForCourse } = useCourses();
  const myCourses = courses.filter(c => (user?.courseIds || []).includes(c.id));

  // All counts derived from reactive getStudentsForCourse (updates on registration)
  const totalStudents = new Set(
    myCourses.flatMap(c => getStudentsForCourse(c.id).map(s => s.id))
  ).size;
  const totalSlots = myCourses.reduce((sum, c) => sum + c.totalSlots, 0);
  const filledSlots = myCourses.reduce((sum, c) => sum + (c.totalSlots - c.slots), 0);

  const recentEnrollments = myCourses
    .flatMap(c => getStudentsForCourse(c.id).map(s => ({ ...s, courseCode: c.code, courseName: c.name })))
    .slice(0, 6);

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Here's a live overview of your courses and students</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen}    label="My Courses"     value={myCourses.length} color="blue"   />
        <StatCard icon={Users}       label="Total Students" value={totalStudents}    color="green"  />
        <StatCard icon={TrendingUp}  label="Slots Filled"   value={filledSlots}      color="purple" />
        <StatCard icon={Clock}       label="Total Capacity" value={totalSlots}       color="orange" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Course Overview */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-900 dark:text-white">My Courses</h2>
            <Link to="/counselor/courses" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {myCourses.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 dark:text-gray-400 text-sm">No courses assigned yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myCourses.map(c => {
                const studentCount = getStudentsForCourse(c.id).length;
                const enrolled = c.totalSlots - c.slots;
                const pct = Math.round((enrolled / c.totalSlots) * 100);
                return (
                  <div key={c.id} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{c.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{c.code} · {c.schedule.day} {c.schedule.startTime}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Badge variant={c.slots === 0 ? 'red' : c.slots <= 5 ? 'yellow' : 'green'}>
                          {c.slots} left
                        </Badge>
                        <span className="text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-0.5 rounded-lg">
                          {studentCount} students
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                        <div className="h-full bg-primary-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{enrolled}/{c.totalSlots}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Enrollments */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-900 dark:text-white">Recent Enrollments</h2>
            <Link to="/counselor/students" className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentEnrollments.length === 0 ? (
            <div className="text-center py-8">
              <GraduationCap className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 dark:text-gray-400 text-sm">No students enrolled yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnrollments.map((s, i) => (
                <div key={`${s.id}-${i}`} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {s.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{s.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{s.courseCode} · {s.courseName}</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
