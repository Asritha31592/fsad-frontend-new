import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff, BookOpen, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/ui/Spinner';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(null);

  const handleLogin = async (role) => {
    if (!form.email || !form.password) { toast.error('Please fill in all fields.'); return; }
    setLoading(role);
    await new Promise(r => setTimeout(r, 700));
    const result = login(form.email, form.password, role);
    setLoading(null);
    if (result.success) {
      toast.success(`Welcome back, ${result.user.name}!`);
      navigate(role === 'student' ? '/student' : '/counselor');
    } else {
      toast.error(result.message);
    }
  };

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-700 dark:text-primary-400 font-bold text-xl">
            <GraduationCap className="h-8 w-8" /> EduSchedule
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">Welcome back</h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Sign in to your account</p>
        </div>

        <div className="card p-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6 text-xs text-blue-700 dark:text-blue-300 space-y-1">
            <p className="font-semibold mb-2">Demo Credentials:</p>
            <p>🎓 Student: <span className="font-mono">student@demo.com</span> / password</p>
            <p>👨‍🏫 Counselor (Sarah): <span className="font-mono">sarah@demo.com</span> / password</p>
            <p>👨‍🏫 Counselor (Michael): <span className="font-mono">michael@demo.com</span> / password</p>
            <p>👨‍🏫 Counselor (Emily): <span className="font-mono">emily@demo.com</span> / password</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
              <input
                type="email" value={form.email} onChange={set('email')} placeholder="you@example.com"
                className="input-field"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin('student')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'} value={form.password} onChange={set('password')}
                  placeholder="Your password" className="input-field pr-10"
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin('student')}
                />
                <button type="button" onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => handleLogin('student')}
                disabled={!!loading}
                className="btn-primary py-3 flex items-center justify-center gap-2 text-sm"
              >
                {loading === 'student' ? <Spinner size="sm" /> : <BookOpen className="h-4 w-4" />}
                Login as Student
              </button>
              <button
                onClick={() => handleLogin('counselor')}
                disabled={!!loading}
                className="btn-secondary py-3 flex items-center justify-center gap-2 text-sm"
              >
                {loading === 'counselor' ? <Spinner size="sm" /> : <UserCheck className="h-4 w-4" />}
                As Counselor
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
