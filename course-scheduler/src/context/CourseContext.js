import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockCourses, mockUsers, mockCounselors } from '../data/mockData';

const CourseContext = createContext(null);

export function CourseProvider({ children }) {
  const [courses, setCourses] = useState(mockCourses);
  // Use mockUsers filtered to students as the single source of truth
  const [students, setStudents] = useState(
    mockUsers.filter(u => u.role === 'student')
  );

  const getCounselorById = useCallback((id) => {
    return mockCounselors.find(c => c.id === id) || null;
  }, []);

  // Returns student objects enrolled in a given course
  const getStudentsForCourse = useCallback((courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return [];
    return students.filter(s => (course.registeredStudents || []).includes(s.id));
  }, [courses, students]);

  const hasScheduleConflict = useCallback((newCourse, registeredCourseIds, currentCourses) => {
    const registered = currentCourses.filter(c => registeredCourseIds.includes(c.id));
    return registered.some(c =>
      c.schedule.day === newCourse.schedule.day &&
      c.id !== newCourse.id &&
      !(newCourse.schedule.endTime <= c.schedule.startTime ||
        newCourse.schedule.startTime >= c.schedule.endTime)
    );
  }, []);

  const registerCourse = useCallback((courseId, userId, registeredCourseIds) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return { success: false, message: 'Course not found.' };
    if (course.slots <= 0) return { success: false, message: 'No available slots.' };
    if (registeredCourseIds.includes(courseId)) return { success: false, message: 'Already registered.' };
    if (hasScheduleConflict(course, registeredCourseIds, courses)) {
      return {
        success: false,
        message: `Schedule conflict! This course overlaps with another on ${course.schedule.day}.`,
      };
    }

    // 1. Decrement slot + add student id to course's registeredStudents
    setCourses(prev => prev.map(c =>
      c.id === courseId
        ? { ...c, slots: c.slots - 1, registeredStudents: [...(c.registeredStudents || []), userId] }
        : c
    ));

    // 2. Add courseId to student's registeredCourses; if student not in list yet, add them
    setStudents(prev => {
      const exists = prev.find(s => s.id === userId);
      if (exists) {
        return prev.map(s =>
          s.id === userId
            ? { ...s, registeredCourses: [...(s.registeredCourses || []), courseId] }
            : s
        );
      }
      // New student (registered via the app) — add them to the list
      const userRecord = mockUsers.find(u => u.id === userId);
      if (userRecord) {
        return [...prev, { ...userRecord, registeredCourses: [courseId] }];
      }
      return prev;
    });

    return { success: true };
  }, [courses, hasScheduleConflict]);

  return (
    <CourseContext.Provider value={{
      courses,
      students,
      registerCourse,
      getStudentsForCourse,
      getCounselorById,
      hasScheduleConflict,
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export const useCourses = () => useContext(CourseContext);
