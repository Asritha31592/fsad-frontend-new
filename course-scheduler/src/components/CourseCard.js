import React, { useState } from 'react';
import { Clock, Users, BookOpen, CheckCircle, Info, Mail, MapPin, Phone, X } from 'lucide-react';
import Badge from './ui/Badge';
import Spinner from './ui/Spinner';
import { useCourses } from '../context/CourseContext';

const categoryColors = {
  'Computer Science': 'blue',
  'Mathematics': 'purple',
  'Physics': 'green',
};

function CounselorPanel({ counselor, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-sm p-6 z-10">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-gray-900 dark:text-white">Counselor Details</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>
        <div className="flex items-center gap-4 mb-5">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
            {counselor.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{counselor.name}</p>
            <p className="text-xs text-primary-600 dark:text-primary-400 font-medium">{counselor.department}</p>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <Mail className="h-4 w-4 text-primary-500 flex-shrink-0" />
            <span className="text-gray-700 dark:text-gray-300">{counselor.email}</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <Phone className="h-4 w-4 text-primary-500 flex-shrink-0" />
            <span className="text-gray-700 dark:text-gray-300">{counselor.phone}</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <MapPin className="h-4 w-4 text-primary-500 flex-shrink-0" />
            <span className="text-gray-700 dark:text-gray-300">{counselor.office}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseDetailModal({ course, counselor, isRegistered, onRegister, onClose }) {
  const [loading, setLoading] = useState(false);
  const slotsPercent = Math.round(((course.totalSlots - course.slots) / course.totalSlots) * 100);

  const handleRegister = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    onRegister(course.id);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-lg p-6 z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={categoryColors[course.category] || 'gray'}>{course.code}</Badge>
              <Badge variant={course.slots === 0 ? 'red' : course.slots <= 5 ? 'yellow' : 'green'}>
                {course.slots === 0 ? 'Full' : `${course.slots} slots left`}
              </Badge>
              {isRegistered && <Badge variant="green">Registered</Badge>}
            </div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{course.name}</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ml-2 flex-shrink-0">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">{course.description}</p>

        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { icon: Clock,   label: 'Schedule', value: `${course.schedule.day} · ${course.schedule.startTime}–${course.schedule.endTime}` },
            { icon: Users,   label: 'Capacity',  value: `${course.totalSlots - course.slots} / ${course.totalSlots} enrolled` },
            { icon: BookOpen,label: 'Credits',   value: `${course.credits} credit hours` },
            { icon: Info,    label: 'Category',  value: course.category },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <Icon className="h-3.5 w-3.5 text-primary-500" />
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</span>
              </div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="mb-5">
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
            <span>Enrollment Progress</span><span>{slotsPercent}%</span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${slotsPercent >= 90 ? 'bg-red-500' : slotsPercent >= 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
              style={{ width: `${slotsPercent}%` }}
            />
          </div>
        </div>

        {counselor && (
          <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl border border-primary-100 dark:border-primary-800 mb-5">
            <p className="text-xs font-semibold text-primary-700 dark:text-primary-400 uppercase tracking-wide mb-2">Instructor / Counselor</p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white font-bold flex-shrink-0">
                {counselor.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{counselor.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{counselor.email}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{counselor.office}</p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleRegister}
          disabled={isRegistered || course.slots === 0 || loading}
          className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2
            ${isRegistered
              ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 cursor-default border border-green-200 dark:border-green-800'
              : course.slots === 0
              ? 'bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500 cursor-not-allowed'
              : 'btn-primary'
            }`}
        >
          {loading ? <Spinner size="sm" /> :
            isRegistered ? <><CheckCircle className="h-4 w-4" /> Already Registered</> :
            course.slots === 0 ? 'Course Full' : 'Register for this Course'}
        </button>
      </div>
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="card p-5 flex flex-col gap-3 animate-pulse">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        </div>
        <div className="h-6 w-10 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      <div className="space-y-2">
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
      </div>
      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full" />
      <div className="h-9 bg-gray-200 dark:bg-gray-700 rounded-lg" />
    </div>
  );
}

export default function CourseCard({ course, isRegistered, onRegister, hasConflict }) {
  const { getCounselorById } = useCourses();
  const [showDetail, setShowDetail] = useState(false);
  const [showCounselor, setShowCounselor] = useState(false);
  const [loading, setLoading] = useState(false);

  const counselor = getCounselorById(course.counselorId);
  const slotsPercent = Math.round(((course.totalSlots - course.slots) / course.totalSlots) * 100);
  const slotsColor = course.slots === 0 ? 'bg-red-500' : course.slots <= 5 ? 'bg-yellow-500' : 'bg-green-500';

  const handleRegister = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    onRegister(course.id);
    setLoading(false);
  };

  return (
    <>
      <div className={`card p-5 flex flex-col gap-3 hover:shadow-md transition-all duration-200 ${hasConflict ? 'border-yellow-400 dark:border-yellow-600' : ''}`}>
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
              <Badge variant={categoryColors[course.category] || 'gray'}>{course.code}</Badge>
              {isRegistered
                ? <Badge variant="green">Registered</Badge>
                : course.slots === 0
                ? <Badge variant="red">Full</Badge>
                : hasConflict
                ? <Badge variant="yellow">Conflict</Badge>
                : <Badge variant="gray">Available</Badge>
              }
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{course.name}</h3>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span className="text-xs font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-1 rounded-lg">
              {course.credits} cr
            </span>
            <button
              onClick={() => setShowDetail(true)}
              className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              title="View course details"
            >
              <Info className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{course.description}</p>

        {/* Course Info */}
        <div className="space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 text-primary-500 flex-shrink-0" />
            <span className="truncate">{course.instructor}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-primary-500 flex-shrink-0" />
            <span>{course.schedule.day} · {course.schedule.startTime}–{course.schedule.endTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-primary-500 flex-shrink-0" />
            <span className={course.slots === 0 ? 'text-red-500 font-medium' : course.slots <= 5 ? 'text-yellow-600 font-medium' : ''}>
              {course.slots === 0 ? 'No slots available' : `${course.slots} of ${course.totalSlots} slots left`}
            </span>
          </div>
        </div>

        {/* Enrollment bar */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span>Enrollment</span>
            <span>{slotsPercent}%</span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className={`h-full ${slotsColor} rounded-full transition-all`} style={{ width: `${slotsPercent}%` }} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-1">
          <button
            onClick={handleRegister}
            disabled={isRegistered || course.slots === 0 || loading}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5
              ${isRegistered
                ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 cursor-default border border-green-200 dark:border-green-800'
                : course.slots === 0
                ? 'bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500 cursor-not-allowed'
                : 'btn-primary'
              }`}
          >
            {loading ? <Spinner size="sm" /> :
              isRegistered ? <><CheckCircle className="h-3.5 w-3.5" /> Registered</> :
              course.slots === 0 ? 'Full' : 'Register'}
          </button>
          {counselor && (
            <button
              onClick={() => setShowCounselor(true)}
              className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5"
              title="View counselor"
            >
              <Users className="h-3.5 w-3.5" /> Counselor
            </button>
          )}
        </div>
      </div>

      {showDetail && (
        <CourseDetailModal
          course={course}
          counselor={counselor}
          isRegistered={isRegistered}
          onRegister={onRegister}
          onClose={() => setShowDetail(false)}
        />
      )}
      {showCounselor && counselor && (
        <CounselorPanel counselor={counselor} onClose={() => setShowCounselor(false)} />
      )}
    </>
  );
}
