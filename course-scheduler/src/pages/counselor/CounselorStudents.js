import React, { useState, useMemo } from 'react';
import { Search, Users, Clock, Mail, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';

export default function CounselorStudents() {
  const { user } = useAuth();
  const { courses, getStudentsForCourse } = useCourses();
  const myCourses = courses.filter(c => (user?.courseIds || []).includes(c.id));
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Build unique student list with all courses they're enrolled in (under this counselor)
  const allStudents = useMemo(() => {
    const map = new Map();
    myCourses.forEach(course => {
      getStudentsForCourse(course.id).forEach(s => {
        if (!map.has(s.id)) map.set(s.id, { ...s, enrolledIn: [] });
        map.get(s.id).enrolledIn.push(course);
      });
    });
    return Array.from(map.values());
  }, [myCourses, getStudentsForCourse]);

  const filtered = useMemo(() =>
    allStudents.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
    ), [allStudents, search]);

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Students</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">All students enrolled in your courses</p>
        </div>
        <div className="card px-4 py-3 flex items-center gap-2 flex-shrink-0">
          <Users className="h-5 w-5 text-primary-500" />
          <span className="text-xl font-bold text-gray-900 dark:text-white">{allStudents.length}</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">total</span>
        </div>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search students by name or email..."
            className="input-field pl-9"
          />
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-16 text-center">
            <Users className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">
              {allStudents.length === 0 ? 'No students enrolled yet' : 'No students found'}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {allStudents.length === 0
                ? 'Students will appear here once they register for your courses.'
                : 'Try a different search term.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  {['#', 'Student Name', 'Email', 'Registered Course', 'Schedule', 'Total Courses', 'Action'].map(h => (
                    <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {filtered.map((s, i) => (
                  <tr
                    key={s.id}
                    className={`transition-colors hover:bg-primary-50 dark:hover:bg-gray-700/30 ${i % 2 !== 0 ? 'bg-gray-50/60 dark:bg-gray-800/20' : ''}`}
                  >
                    <td className="px-5 py-4 text-gray-400 dark:text-gray-500 font-mono text-xs">{i + 1}</td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {s.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white whitespace-nowrap">{s.name}</span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                        <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                        <span>{s.email}</span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1">
                        {s.enrolledIn.map(c => (
                          <Badge key={c.id} variant="blue">{c.code}</Badge>
                        ))}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        {s.enrolledIn.map(c => (
                          <div key={c.id} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                            <Clock className="h-3 w-3 text-primary-500 flex-shrink-0" />
                            {c.schedule.day} · {c.schedule.startTime}–{c.schedule.endTime}
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <Badge variant="purple">{s.registeredCourses.length} courses</Badge>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelectedStudent(s)}
                        className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium whitespace-nowrap"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Student Detail Modal */}
      <Modal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent?.name || ''}
      >
        {selectedStudent && (
          <div className="space-y-5">
            {/* Profile */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                {selectedStudent.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedStudent.name}</p>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  <Mail className="h-3.5 w-3.5" /> {selectedStudent.email}
                </div>
                <div className="flex gap-2 mt-2">
                  <Badge variant="blue">Student</Badge>
                  <Badge variant="purple">{selectedStudent.registeredCourses.length} total courses</Badge>
                </div>
              </div>
            </div>

            {/* Enrolled courses under this counselor */}
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary-500" />
                Enrolled in your courses ({selectedStudent.enrolledIn.length})
              </p>
              <div className="space-y-2">
                {selectedStudent.enrolledIn.map(c => (
                  <div key={c.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{c.name}</p>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        <Clock className="h-3 w-3" />
                        {c.schedule.day} · {c.schedule.startTime}–{c.schedule.endTime}
                      </div>
                    </div>
                    <Badge variant="blue">{c.code}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
