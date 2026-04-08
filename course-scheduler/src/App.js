import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './components/layout/DashboardLayout';

import StudentDashboard from './pages/student/StudentDashboard';
import BrowseCourses from './pages/student/BrowseCourses';
import StudentSchedule from './pages/student/StudentSchedule';

import CounselorDashboard from './pages/counselor/CounselorDashboard';
import CounselorCourses from './pages/counselor/CounselorCourses';
import CounselorStudents from './pages/counselor/CounselorStudents';

export default function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: { borderRadius: '12px', fontSize: '14px' },
              success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/student" element={<DashboardLayout requiredRole="student" />}>
              <Route index element={<StudentDashboard />} />
              <Route path="courses" element={<BrowseCourses />} />
              <Route path="schedule" element={<StudentSchedule />} />
            </Route>

            <Route path="/counselor" element={<DashboardLayout requiredRole="counselor" />}>
              <Route index element={<CounselorDashboard />} />
              <Route path="courses" element={<CounselorCourses />} />
              <Route path="students" element={<CounselorStudents />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CourseProvider>
    </AuthProvider>
  );
}
