export const mockCounselors = [
  { id: 2, name: "Dr. Sarah Johnson",    email: "sarah@demo.com",   department: "Computer Science", phone: "+1 (555) 201-0001", office: "CS Building, Room 204" },
  { id: 3, name: "Prof. Michael Chen",   email: "michael@demo.com", department: "Mathematics",      phone: "+1 (555) 201-0002", office: "Math Hall, Room 112"   },
  { id: 4, name: "Dr. Emily Rodriguez",  email: "emily@demo.com",   department: "Computer Science", phone: "+1 (555) 201-0003", office: "CS Building, Room 310" },
  { id: 5, name: "Dr. James Wilson",     email: "james@demo.com",   department: "Physics",          phone: "+1 (555) 201-0004", office: "Physics Lab, Room 08"  },
];

// Single source of truth for all users (students + counselors)
export const mockUsers = [
  // Students
  { id: 1,  name: "Alex Thompson",       email: "student@demo.com", password: "password", role: "student",   registeredCourses: [1, 2, 5] },
  { id: 6,  name: "Maria Garcia",        email: "maria@demo.com",   password: "password", role: "student",   registeredCourses: [1, 3, 7] },
  { id: 7,  name: "James Lee",           email: "james@demo.com",   password: "password", role: "student",   registeredCourses: [2, 4, 8] },
  { id: 8,  name: "Priya Patel",         email: "priya@demo.com",   password: "password", role: "student",   registeredCourses: [1, 5, 6] },
  { id: 9,  name: "Noah Williams",       email: "noah@demo.com",    password: "password", role: "student",   registeredCourses: [2, 3]    },
  { id: 10, name: "Emma Davis",          email: "emma@demo.com",    password: "password", role: "student",   registeredCourses: [1, 8]    },
  // Counselors
  { id: 2,  name: "Dr. Sarah Johnson",   email: "sarah@demo.com",   password: "password", role: "counselor", courseIds: [1, 2, 8] },
  { id: 3,  name: "Prof. Michael Chen",  email: "michael@demo.com", password: "password", role: "counselor", courseIds: [3, 4]    },
  { id: 4,  name: "Dr. Emily Rodriguez", email: "emily@demo.com",   password: "password", role: "counselor", courseIds: [5, 6]    },
  { id: 5,  name: "Dr. James Wilson",    email: "james@demo.com",   password: "password", role: "counselor", courseIds: [7]       },
];

export const mockCourses = [
  {
    id: 1, name: "Introduction to Computer Science", code: "CS101",
    instructor: "Dr. Sarah Johnson", counselorId: 2,
    slots: 5, totalSlots: 30,
    schedule: { day: "Monday",    startTime: "09:00", endTime: "10:30" },
    description: "Fundamentals of programming and computational thinking.",
    category: "Computer Science", credits: 3,
    registeredStudents: [1, 6, 8, 10],
  },
  {
    id: 2, name: "Data Structures & Algorithms", code: "CS201",
    instructor: "Dr. Sarah Johnson", counselorId: 2,
    slots: 12, totalSlots: 25,
    schedule: { day: "Wednesday", startTime: "11:00", endTime: "12:30" },
    description: "Arrays, linked lists, trees, graphs, and algorithm analysis.",
    category: "Computer Science", credits: 4,
    registeredStudents: [1, 7, 9],
  },
  {
    id: 3, name: "Calculus I", code: "MATH101",
    instructor: "Prof. Michael Chen", counselorId: 3,
    slots: 8, totalSlots: 40,
    schedule: { day: "Tuesday",   startTime: "09:00", endTime: "10:30" },
    description: "Limits, derivatives, and integrals of single-variable functions.",
    category: "Mathematics", credits: 4,
    registeredStudents: [6, 9],
  },
  {
    id: 4, name: "Linear Algebra", code: "MATH201",
    instructor: "Prof. Michael Chen", counselorId: 3,
    slots: 15, totalSlots: 35,
    schedule: { day: "Thursday",  startTime: "14:00", endTime: "15:30" },
    description: "Vectors, matrices, linear transformations, and eigenvalues.",
    category: "Mathematics", credits: 3,
    registeredStudents: [7],
  },
  {
    id: 5, name: "Web Development", code: "CS301",
    instructor: "Dr. Emily Rodriguez", counselorId: 4,
    slots: 3, totalSlots: 20,
    schedule: { day: "Monday",    startTime: "14:00", endTime: "15:30" },
    description: "HTML, CSS, JavaScript, React, and modern web technologies.",
    category: "Computer Science", credits: 3,
    registeredStudents: [1, 8],
  },
  {
    id: 6, name: "Database Systems", code: "CS302",
    instructor: "Dr. Emily Rodriguez", counselorId: 4,
    slots: 7, totalSlots: 25,
    schedule: { day: "Friday",    startTime: "10:00", endTime: "11:30" },
    description: "Relational databases, SQL, normalization, and transactions.",
    category: "Computer Science", credits: 3,
    registeredStudents: [8],
  },
  {
    id: 7, name: "Physics I", code: "PHY101",
    instructor: "Dr. James Wilson", counselorId: 5,
    slots: 20, totalSlots: 45,
    schedule: { day: "Tuesday",   startTime: "11:00", endTime: "12:30" },
    description: "Mechanics, kinematics, dynamics, and energy.",
    category: "Physics", credits: 4,
    registeredStudents: [6],
  },
  {
    id: 8, name: "Machine Learning", code: "CS401",
    instructor: "Dr. Sarah Johnson", counselorId: 2,
    slots: 2, totalSlots: 20,
    schedule: { day: "Wednesday", startTime: "09:00", endTime: "10:30" },
    description: "Supervised, unsupervised learning, neural networks, and deep learning.",
    category: "Computer Science", credits: 4,
    registeredStudents: [7, 10],
  },
];

export const DAYS_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
