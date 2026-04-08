import React, { useState, useMemo } from 'react';
import { Clock, Users, BookOpen, Search, GraduationCap, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';

function StudentTableModal({ course, students, isOpen, onClose }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() =>
    students.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
    ), [students, search]);

  // Get the schedule of this course for each student (they're all in this course)
  const courseSchedule = `${course.schedule.day} · ${course.schedule.startTime}–${course.schedule.endTime}`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${course.name} — Enrolled Students`}>
      <div className="space-y-4">
        {/* Course summary */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="blue">{course.code}</Badge>
          <Badge variant="gray">{courseSchedule}</Badge>
          <Badge variant={course.slots === 0 ? 'red' : course.slots <= 5 ? 'yellow' : 'green'}>
            {course.slots === 0 ? 'Full' : `${course.slots} slots left`}
          </Badge>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search students..."
            className="input-field pl-9 text-sm"
          />
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="text-center py-10">
            <GraduationCap className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {students.length === 0 ? 'No students enrolled yet.' : 'No students match your search.'}
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">#</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Student</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Email</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Registered Course</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Schedule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                  {filtered.map((s, i) => (
                    <tr
                      key={s.id}
                      className={`transition-colors hover:bg-primary-50 dark:hover:bg-gray-700/40 ${i % 2 === 0 ? '' : 'bg-gray-50/50 dark:bg-gray-800/30'}`}
                    >
                      <td className="px-4 py-3 text-gray-400 dark:text-gray-500 font-mono text-xs">{i + 1}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {s.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white whitespace-nowrap">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                          <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                          <span className="text-xs">{s.email}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="blue">{course.code}</Badge>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 whitespace-nowrap">{course.name}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                          <Clock className="h-3.5 w-3.5 text-primary-500 flex-shrink-0" />
                          {courseSchedule}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-500 dark:text-gray-400 text-right">
          {filtered.length} of {students.length} student{students.length !== 1 ? 's' : ''}
          {search && ' (filtered)'}
        </p>
      </div>
    </Modal>
  );
}

export default function CounselorCourses() {
  const { user } = useAuth();
  const { courses, getStudentsForCourse } = useCourses();
  const myCourses = courses.filter(c => (user?.courseIds || []).includes(c.id));
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Courses</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your assigned courses and enrolled students</p>
      </div>

      {myCourses.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl mb-4">
            <BookOpen className="h-8 w-8 text-gray-400 dark:text-gray-500" />
          </div>
          <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">No courses assigned yet</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Contact the administrator to get courses assigned to your profile.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {myCourses.map(course => {
            const students = getStudentsForCourse(course.id);
            const enrolled = course.totalSlots - course.slots;
            const pct = Math.round((enrolled / course.totalSlots) * 100);

            return (
              <div key={course.id} className="card p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
                {/* Card header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="blue">{course.code}</Badge>
                      <Badge variant={course.slots === 0 ? 'red' : course.slots <= 5 ? 'yellow' : 'green'}>
                        {course.slots === 0 ? 'Full' : `${course.slots} slots left`}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white leading-tight">{course.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{course.description}</p>
                  </div>
                  {/* Student count badge */}
                  <div className="flex-shrink-0 text-center bg-primary-50 dark:bg-primary-900/30 rounded-xl px-3 py-2">
                    <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 leading-none">{students.length}</p>
                    <p className="text-xs text-primary-500 dark:text-primary-500 mt-0.5">students</p>
                  </div>
                </div>

                {/* Schedule & capacity */}
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary-500 flex-shrink-0" />
                    <span>{course.schedule.day} · {course.schedule.startTime}–{course.schedule.endTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary-500 flex-shrink-0" />
                    <span>{enrolled} of {course.totalSlots} seats filled</span>
                  </div>
                </div>

                {/* Enrollment bar */}
                <div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                    <span>Enrollment</span>
                    <span className="font-medium">{pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Action */}
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="btn-primary w-full py-2.5 text-sm flex items-center justify-center gap-2 mt-auto"
                >
                  <Users className="h-4 w-4" />
                  View Students ({students.length})
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Student Table Modal */}
      {selectedCourse && (
        <StudentTableModal
          course={selectedCourse}
          students={getStudentsForCourse(selectedCourse.id)}
          isOpen={!!selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
}
