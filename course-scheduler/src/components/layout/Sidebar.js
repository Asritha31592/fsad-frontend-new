import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap, LayoutDashboard, BookOpen, Calendar,
  Users, LogOut, Moon, Sun, Menu, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const studentLinks = [
  { to: '/student', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/student/courses', icon: BookOpen, label: 'Browse Courses' },
  { to: '/student/schedule', icon: Calendar, label: 'My Schedule' },
];

const counselorLinks = [
  { to: '/counselor', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/counselor/courses', icon: BookOpen, label: 'My Courses' },
  { to: '/counselor/students', icon: Users, label: 'Students' },
];

export default function Sidebar() {
  const { user, logout, darkMode, toggleDarkMode } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const links = user?.role === 'student' ? studentLinks : counselorLinks;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} transition-all duration-300 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col min-h-screen sticky top-0`}>
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
        {!collapsed && (
          <div className="flex items-center gap-2 font-bold text-primary-700 dark:text-primary-400">
            <GraduationCap className="h-6 w-6 flex-shrink-0" />
            <span className="text-sm">EduSchedule</span>
          </div>
        )}
        {collapsed && <GraduationCap className="h-6 w-6 text-primary-700 dark:text-primary-400 mx-auto" />}
        <button
          onClick={() => setCollapsed(p => !p)}
          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ml-auto"
        >
          {collapsed ? <ChevronRight className="h-4 w-4 text-gray-500" /> : <Menu className="h-4 w-4 text-gray-500" />}
        </button>
      </div>

      {!collapsed && (
        <div className="px-4 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {user?.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
            }
            title={collapsed ? label : undefined}
          >
            <Icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
        <button
          onClick={toggleDarkMode}
          className={`sidebar-link w-full ${collapsed ? 'justify-center px-2' : ''}`}
          title={collapsed ? (darkMode ? 'Light Mode' : 'Dark Mode') : undefined}
        >
          {darkMode ? <Sun className="h-5 w-5 flex-shrink-0 text-yellow-400" /> : <Moon className="h-5 w-5 flex-shrink-0" />}
          {!collapsed && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button
          onClick={handleLogout}
          className={`sidebar-link w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 ${collapsed ? 'justify-center px-2' : ''}`}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
