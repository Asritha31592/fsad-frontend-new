import React from 'react';
import { Clock, User, Award, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import Badge from '../../components/ui/Badge';
import { DAYS_ORDER } from '../../data/mockData';

const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const COLORS = [
  'bg-blue-100 border-blue-400 text-blue-800 dark:bg-blue-900/40 dark:border-blue-500 dark:text-blue-200',
  'bg-purple-100 border-purple-400 text-purple-800 dark:bg-purple-900/40 dark:border-purple-500 dark:text-purple-200',
  'bg-green-100 border-green-400 text-green-800 dark:bg-green-900/40 dark:border-green-500 dark:text-green-200',
  'bg-orange-100 border-orange-400 text-orange-800 dark:bg-orange-900/40 dark:border-orange-500 dark:text-orange-200',
  'bg-pink-100 border-pink-400 text-pink-800 dark:bg-pink-900/40 dark:border-pink-500 dark:text-pink-200',
];

function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

export default function StudentSchedule() {
  const { user } = useAuth();
  const { courses } = useCourses();
  const registered = courses.filter(c => (user?.registeredCourses || []).includes(c.id));
  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  const colorMap = {};
  registered.forEach((c, i) => { colorMap[c.id] = COLORS[i % COLORS.length]; });

  const getCourseAtSlot = (day, timeSlot) => {
    const slotMin = timeToMinutes(timeSlot);
    return registered.find(c =>
      c.schedule.day === day &&
      timeToMinutes(c.schedule.startTime) <= slotMin &&
      timeToMinutes(c.schedule.endTime) > slotMin
    );
  };

  const isStartSlot = (course, timeSlot) => course.schedule.startTime === timeSlot;

  const getRowSpan = (course) => {
    const duration = timeToMinutes(course.schedule.endTime) - timeToMinutes(course.schedule.startTime);
    return Math.round(duration / 60);
  };

  const renderedCells = new Set();

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Schedule</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Your weekly course timetable</p>
        </div>
        <div className="flex gap-3">
          <div className="card px-4 py-2 text-center">
            <p className="text-xl font-bold text-primary-600 dark:text-primary-400">{registered.length}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Courses</p>
          </div>
          <div className="card px-4 py-2 text-center">
            <p className="text-xl font-bold text-purple-600 dark:text-purple-400">{totalCredits}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Credits</p>
          </div>
        </div>
      </div>

      {registered.length === 0 ? (
        <div className="card p-16 text-center">
          <Calendar className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No courses registered. Browse courses to get started.</p>
        </div>
      ) : (
        <>
          {/* Calendar Grid */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800">
                    <th className="w-16 p-3 text-xs font-medium text-gray-500 dark:text-gray-400 text-left border-b border-r border-gray-200 dark:border-gray-700">Time</th>
                    {DAYS_ORDER.map(day => (
                      <th key={day} className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 text-center border-b border-r border-gray-200 dark:border-gray-700 last:border-r-0">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TIME_SLOTS.map(slot => (
                    <tr key={slot} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="p-2 text-xs text-gray-400 dark:text-gray-500 border-r border-gray-200 dark:border-gray-700 align-top font-mono">
                        {slot}
                      </td>
                      {DAYS_ORDER.map(day => {
                        const cellKey = `${day}-${slot}`;
                        if (renderedCells.has(cellKey)) return null;

                        const course = getCourseAtSlot(day, slot);
                        if (!course) {
                          return <td key={cellKey} className="p-1 border-r border-gray-100 dark:border-gray-800 last:border-r-0 h-12" />;
                        }

                        if (!isStartSlot(course, slot)) {
                          renderedCells.add(cellKey);
                          return null;
                        }

                        const span = getRowSpan(course);
                        for (let i = 0; i < span; i++) {
                          const idx = TIME_SLOTS.indexOf(slot) + i;
                          if (idx < TIME_SLOTS.length) renderedCells.add(`${day}-${TIME_SLOTS[idx]}`);
                        }

                        return (
                          <td key={cellKey} rowSpan={span} className="p-1 border-r border-gray-100 dark:border-gray-800 last:border-r-0 align-top">
                            <div className={`h-full rounded-lg border-l-4 p-2 ${colorMap[course.id]}`}>
                              <p className="text-xs font-bold leading-tight">{course.code}</p>
                              <p className="text-xs leading-tight mt-0.5 opacity-80 line-clamp-2">{course.name}</p>
                              <p className="text-xs mt-1 opacity-70">{course.schedule.startTime}–{course.schedule.endTime}</p>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Course List */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Registered Courses</h2>
            <div className="space-y-3">
              {registered.map(c => (
                <div key={c.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className={`w-1 h-12 rounded-full border-l-4 ${colorMap[c.id]}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400">{c.code}</span>
                      <Badge variant="blue">{c.credits} credits</Badge>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{c.name}</p>
                  </div>
                  <div className="text-right text-xs text-gray-500 dark:text-gray-400 space-y-1">
                    <div className="flex items-center gap-1 justify-end">
                      <User className="h-3 w-3" /> {c.instructor.split(' ').slice(-1)[0]}
                    </div>
                    <div className="flex items-center gap-1 justify-end">
                      <Clock className="h-3 w-3" /> {c.schedule.day.slice(0, 3)} {c.schedule.startTime}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Award className="h-4 w-4 text-purple-500" />
                Total Credits Enrolled
              </div>
              <span className="text-lg font-bold text-purple-600 dark:text-purple-400">{totalCredits}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
