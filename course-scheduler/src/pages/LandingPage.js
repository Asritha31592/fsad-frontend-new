import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Calendar, Users, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const features = [
  { icon: BookOpen, title: 'Browse Courses', desc: 'Explore hundreds of courses across all departments.' },
  { icon: Calendar, title: 'Smart Scheduling', desc: 'Automatic conflict detection keeps your schedule clean.' },
  { icon: Users, title: 'Expert Counselors', desc: 'Get guidance from dedicated academic counselors.' },
];

const stats = [
  { value: '500+', label: 'Courses Available' },
  { value: '10K+', label: 'Students Enrolled' },
  { value: '200+', label: 'Expert Instructors' },
  { value: '98%', label: 'Satisfaction Rate' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-blue-500 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <GraduationCap className="h-4 w-4" />
              Academic Year 2024–2025
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Smart Course Selection &amp; Scheduling
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-2xl">
              Plan your academic journey with ease. Browse courses, avoid schedule conflicts, and connect with counselors — all in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all shadow-lg">
                Get Started Free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-bold px-6 py-3 rounded-xl hover:bg-white/30 transition-all border border-white/30">
                Sign In
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              {['No credit card required', 'Free for students', 'Instant access'].map(t => (
                <div key={t} className="flex items-center gap-1.5 text-sm text-blue-100">
                  <CheckCircle className="h-4 w-4 text-green-300" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 dark:bg-gray-800 border-y border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extrabold text-primary-600 dark:text-primary-400">{value}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Everything you need to succeed</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Our platform provides all the tools students and counselors need for seamless academic planning.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-8 text-center hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 dark:bg-primary-900/30 rounded-2xl mb-4">
                <Icon className="h-7 w-7 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-700 dark:bg-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to plan your semester?</h2>
          <p className="text-blue-200 mb-8">Join thousands of students already using EduSchedule.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-all shadow-lg">
            Create Free Account <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        © 2024 EduSchedule · Student Course Selection &amp; Scheduling System
      </footer>
    </div>
  );
}
