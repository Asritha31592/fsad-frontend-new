import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(mockUsers);
  const [darkMode, setDarkMode] = useState(false);

  const login = useCallback((email, password, role) => {
    // Always read from the latest users state
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() &&
           u.password === password &&
           u.role === role
    );
    if (found) {
      setUser({ ...found });
      return { success: true, user: found };
    }
    return { success: false, message: 'Invalid credentials or role mismatch.' };
  }, [users]);

  const register = useCallback((name, email, password, role) => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Email already registered.' };
    }
    const newUser = {
      id: Date.now(),
      name, email, password, role,
      registeredCourses: [],
      courseIds: [],
    };
    setUsers(prev => [...prev, newUser]);
    return { success: true };
  }, [users]);

  const logout = useCallback(() => setUser(null), []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  }, []);

  // Called after a student successfully registers for a course
  const updateUserCourses = useCallback((userId, courseId) => {
    setUsers(prev => prev.map(u =>
      u.id === userId
        ? { ...u, registeredCourses: [...(u.registeredCourses || []), courseId] }
        : u
    ));
    // Keep the active session user object in sync too
    setUser(prev =>
      prev && prev.id === userId
        ? { ...prev, registeredCourses: [...(prev.registeredCourses || []), courseId] }
        : prev
    );
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      users,
      login,
      register,
      logout,
      darkMode,
      toggleDarkMode,
      updateUserCourses,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
