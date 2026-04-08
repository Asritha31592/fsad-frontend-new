import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useAuth();
  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-700 dark:text-primary-400">
          <GraduationCap className="h-7 w-7" />
          EduSchedule
        </Link>
        <div className="flex items-center gap-3">
          <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-600" />}
          </button>
          <Link to="/login" className="btn-secondary text-sm">Login</Link>
          <Link to="/register" className="btn-primary text-sm">Register</Link>
        </div>
      </div>
    </nav>
  );
}
