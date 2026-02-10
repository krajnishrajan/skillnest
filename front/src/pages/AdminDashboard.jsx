import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock data for admin dashboard
const MOCK_STATS = {
  totalCourses: 124,
  totalStudents: 12840,
  revenue: 45200,
  courseGrowth: 12,
  studentGrowth: 5,
  revenueGrowth: 8
};

const MOCK_ADMIN_COURSES = [
  {
    id: '1',
    title: 'UI/UX Masterclass',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=100',
    category: 'Design',
    price: 89.00,
    enrolled: 1204,
    status: 'Published',
    lastUpdated: '2 days ago'
  },
  {
    id: '2',
    title: 'Full Stack Dev Bootcamp',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100',
    category: 'Development',
    price: 149.00,
    enrolled: 3450,
    status: 'Published',
    lastUpdated: '5 days ago'
  },
  {
    id: '3',
    title: 'Digital Marketing Strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100',
    category: 'Marketing',
    price: 59.00,
    enrolled: 892,
    status: 'Draft',
    lastUpdated: '1 week ago'
  },
  {
    id: '4',
    title: 'Python for Data Science',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=100',
    category: 'Development',
    price: 120.00,
    enrolled: 2115,
    status: 'Published',
    lastUpdated: '12 hours ago'
  },
  {
    id: '5',
    title: 'AWS Cloud Certification',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100',
    category: 'Development',
    price: 199.00,
    enrolled: 1876,
    status: 'Published',
    lastUpdated: '3 days ago'
  },
  {
    id: '6',
    title: 'Product Management Fundamentals',
    image: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=100',
    category: 'Business',
    price: 79.00,
    enrolled: 654,
    status: 'Draft',
    lastUpdated: '2 weeks ago'
  }
];

const MOCK_USERS = [
  { id: '1', name: 'John Doe', email: 'john@example.com', enrolledCourses: 5, joinDate: '2024-01-15', status: 'Active' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', enrolledCourses: 3, joinDate: '2024-02-01', status: 'Active' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', enrolledCourses: 8, joinDate: '2023-11-20', status: 'Active' },
  { id: '4', name: 'Sarah Williams', email: 'sarah@example.com', enrolledCourses: 2, joinDate: '2024-01-28', status: 'Inactive' },
  { id: '5', name: 'David Brown', email: 'david@example.com', enrolledCourses: 6, joinDate: '2023-12-10', status: 'Active' },
];

const MOCK_ENROLLMENTS = [
  { id: '1', student: 'John Doe', course: 'UI/UX Masterclass', date: '2024-02-08', amount: 89.00, status: 'Completed' },
  { id: '2', student: 'Jane Smith', course: 'Full Stack Dev Bootcamp', date: '2024-02-07', amount: 149.00, status: 'Completed' },
  { id: '3', student: 'Mike Johnson', course: 'Python for Data Science', date: '2024-02-06', amount: 120.00, status: 'Pending' },
  { id: '4', student: 'Sarah Williams', course: 'Digital Marketing Strategy', date: '2024-02-05', amount: 59.00, status: 'Completed' },
  { id: '5', student: 'David Brown', course: 'AWS Cloud Certification', date: '2024-02-04', amount: 199.00, status: 'Refunded' },
];

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState(MOCK_ADMIN_COURSES);
  const [showAddCourse, setShowAddCourse] = useState(false);

  // Check if user is admin
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/auth');
    }
  }, [user, navigate]);

  const getCategoryColor = (category) => {
    const colors = {
      Design: 'bg-purple-100 text-purple-700',
      Development: 'bg-blue-100 text-blue-700',
      Marketing: 'bg-orange-100 text-orange-700',
      Business: 'bg-green-100 text-green-700',
      'Data Science': 'bg-cyan-100 text-cyan-700'
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  const getStatusColor = (status) => {
    const colors = {
      Published: 'text-green-600',
      Draft: 'text-amber-600',
      Active: 'text-green-600',
      Inactive: 'text-red-600',
      Completed: 'text-green-600',
      Pending: 'text-amber-600',
      Refunded: 'text-red-600'
    };
    return colors[status] || 'text-slate-600';
  };

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sidebarItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'courses', icon: 'school', label: 'Courses' },
    { id: 'users', icon: 'group', label: 'Users' },
    { id: 'enrollments', icon: 'assignment', label: 'Enrollments' },
    { id: 'payments', icon: 'payments', label: 'Payments' },
  ];

  // Simple sparkline component
  const Sparkline = ({ trend }) => (
    <svg width="60" height="30" viewBox="0 0 60 30" className="text-primary">
      <path 
        d={trend === 'up' 
          ? "M0,25 L10,20 L20,22 L30,15 L40,18 L50,10 L60,5" 
          : "M0,5 L10,10 L20,8 L30,15 L40,12 L50,20 L60,25"
        }
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <span className="material-symbols-outlined text-xl">school</span>
            </div>
            <div>
              <span className="text-lg font-bold">SkillNest</span>
              <p className="text-xs text-slate-400">Admin Portal</p>
            </div>
          </Link>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {sidebarItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                    activeTab === item.id
                      ? 'bg-primary text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition-all">
            <span className="material-symbols-outlined text-xl">settings</span>
            Settings
          </button>
        </div>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center font-bold">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{user?.name || 'Alex Johnson'}</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
            <button onClick={logout} className="text-slate-400 hover:text-white">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-slate-900">
            {activeTab === 'dashboard' && 'Dashboard Overview'}
            {activeTab === 'courses' && 'Manage Courses'}
            {activeTab === 'users' && 'Manage Users'}
            {activeTab === 'enrollments' && 'Enrollments'}
            {activeTab === 'payments' && 'Payments'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <span className="material-symbols-outlined text-xl">search</span>
              </span>
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-2.5 bg-slate-100 border-0 rounded-full text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none w-64"
              />
            </div>
            <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button 
              onClick={() => setShowAddCourse(true)}
              className="bg-primary text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90"
            >
              <span className="material-symbols-outlined text-xl">add</span>
              Add Course
            </button>
          </div>
        </header>

        <div className="p-8">
          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">Total Courses</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-4xl font-black text-slate-900">{MOCK_STATS.totalCourses}</h3>
                      <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                        <span className="material-symbols-outlined text-sm">trending_up</span>
                        +{MOCK_STATS.courseGrowth}% vs last month
                      </p>
                    </div>
                    <Sparkline trend="up" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">Total Students</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-4xl font-black text-slate-900">{MOCK_STATS.totalStudents.toLocaleString()}</h3>
                      <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                        <span className="material-symbols-outlined text-sm">trending_up</span>
                        +{MOCK_STATS.studentGrowth}% vs last month
                      </p>
                    </div>
                    <Sparkline trend="up" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">Revenue</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-4xl font-black text-slate-900">₹{MOCK_STATS.revenue.toLocaleString()}</h3>
                      <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                        <span className="material-symbols-outlined text-sm">trending_up</span>
                        +{MOCK_STATS.revenueGrowth}% vs last month
                      </p>
                    </div>
                    <Sparkline trend="up" />
                  </div>
                </div>
              </div>

              {/* Recent Activity & Quick Stats */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Recent Enrollments */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold mb-4">Recent Enrollments</h3>
                  <div className="space-y-4">
                    {MOCK_ENROLLMENTS.slice(0, 4).map((enrollment) => (
                      <div key={enrollment.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                            {enrollment.student.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{enrollment.student}</p>
                            <p className="text-sm text-slate-500">{enrollment.course}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-900">₹{enrollment.amount.toFixed(2)}</p>
                          <p className="text-xs text-slate-500">{enrollment.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Courses */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold mb-4">Top Performing Courses</h3>
                  <div className="space-y-4">
                    {MOCK_ADMIN_COURSES.slice(0, 4).sort((a, b) => b.enrolled - a.enrolled).map((course, i) => (
                      <div key={course.id} className="flex items-center gap-3">
                        <span className="text-lg font-bold text-slate-300 w-6">#{i + 1}</span>
                        <img src={course.image} alt={course.title} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-900 truncate text-sm">{course.title}</p>
                          <p className="text-xs text-slate-500">{course.enrolled.toLocaleString()} students</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Revenue Chart Placeholder */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold">Revenue Overview</h3>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Weekly</button>
                    <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg">Monthly</button>
                    <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Yearly</button>
                  </div>
                </div>
                <div className="h-64 flex items-end justify-around gap-4 border-b border-slate-200 pb-4">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, i) => {
                    const heights = [40, 55, 65, 50, 75, 85, 70, 90, 80, 95, 88, 100];
                    return (
                      <div key={month} className="flex flex-col items-center gap-2 flex-1">
                        <div 
                          className="w-full bg-primary/20 rounded-t-lg hover:bg-primary/40 transition-all cursor-pointer relative group"
                          style={{ height: `${heights[i]}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            ₹{Math.round(heights[i] * 500).toLocaleString()}
                          </div>
                        </div>
                        <span className="text-xs text-slate-500">{month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Courses View */}
          {activeTab === 'courses' && (
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-lg font-bold">Active Courses</h3>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
                    <span className="material-symbols-outlined text-lg">filter_list</span>
                    Filter
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
                    <span className="material-symbols-outlined text-lg">download</span>
                    Export
                  </button>
                </div>
              </div>
              
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Course Detail</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Pricing</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Enrolled</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <img src={course.image} alt={course.title} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-bold text-slate-900">{course.title}</p>
                            <p className="text-sm text-slate-500">Last updated {course.lastUpdated}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(course.category)}`}>
                          {course.category}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-bold text-slate-900">₹{course.price.toFixed(2)}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-slate-700">{course.enrolled.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`flex items-center gap-1 text-sm font-medium ${getStatusColor(course.status)}`}>
                          <span className="w-2 h-2 rounded-full bg-current"></span>
                          {course.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <button className="p-2 hover:bg-slate-100 rounded-lg">
                          <span className="material-symbols-outlined text-slate-500">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="p-6 flex items-center justify-between border-t border-slate-200">
                <p className="text-sm text-slate-500">Showing 1 to {filteredCourses.length} of {MOCK_STATS.totalCourses} courses</p>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50">
                    <span className="material-symbols-outlined text-sm">chevron_left</span>
                  </button>
                  <button className="w-9 h-9 flex items-center justify-center bg-primary text-white rounded-lg font-bold text-sm">1</button>
                  <button className="w-9 h-9 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50 text-sm">2</button>
                  <button className="w-9 h-9 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50 text-sm">3</button>
                  <span className="text-slate-400 px-2">...</span>
                  <button className="w-9 h-9 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50">
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Users View */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-lg font-bold">All Users</h3>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
                    <span className="material-symbols-outlined text-lg">filter_list</span>
                    Filter
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90">
                    <span className="material-symbols-outlined text-lg">person_add</span>
                    Add User
                  </button>
                </div>
              </div>
              
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Email</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Enrolled Courses</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Join Date</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.map((user) => (
                    <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-900">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-600">{user.email}</td>
                      <td className="py-4 px-6 text-slate-700">{user.enrolledCourses}</td>
                      <td className="py-4 px-6 text-slate-500">{user.joinDate}</td>
                      <td className="py-4 px-6">
                        <span className={`flex items-center gap-1 text-sm font-medium ${getStatusColor(user.status)}`}>
                          <span className="w-2 h-2 rounded-full bg-current"></span>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <button className="p-2 hover:bg-slate-100 rounded-lg">
                          <span className="material-symbols-outlined text-slate-500">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Enrollments View */}
          {activeTab === 'enrollments' && (
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-lg font-bold">All Enrollments</h3>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
                  <span className="material-symbols-outlined text-lg">download</span>
                  Export Report
                </button>
              </div>
              
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Student</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Course</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                    <th className="text-left py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_ENROLLMENTS.map((enrollment) => (
                    <tr key={enrollment.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                            {enrollment.student.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-900">{enrollment.student}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-700">{enrollment.course}</td>
                      <td className="py-4 px-6 text-slate-500">{enrollment.date}</td>
                      <td className="py-4 px-6 font-bold text-slate-900">₹{enrollment.amount.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={`flex items-center gap-1 text-sm font-medium ${getStatusColor(enrollment.status)}`}>
                          <span className="w-2 h-2 rounded-full bg-current"></span>
                          {enrollment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Payments View */}
          {activeTab === 'payments' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">Total Revenue</p>
                  <h3 className="text-3xl font-black text-slate-900">₹{MOCK_STATS.revenue.toLocaleString()}</h3>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">This Month</p>
                  <h3 className="text-3xl font-black text-green-600">₹8,450</h3>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">Pending</p>
                  <h3 className="text-3xl font-black text-amber-600">₹1,230</h3>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-2">Refunded</p>
                  <h3 className="text-3xl font-black text-red-600">₹450</h3>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
                <div className="space-y-4">
                  {MOCK_ENROLLMENTS.map((enrollment) => (
                    <div key={enrollment.id} className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          enrollment.status === 'Completed' ? 'bg-green-100 text-green-600' :
                          enrollment.status === 'Pending' ? 'bg-amber-100 text-amber-600' :
                          'bg-red-100 text-red-600'
                        }`}>
                          <span className="material-symbols-outlined">
                            {enrollment.status === 'Completed' ? 'check_circle' :
                             enrollment.status === 'Pending' ? 'schedule' : 'cancel'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{enrollment.student}</p>
                          <p className="text-sm text-slate-500">{enrollment.course}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          enrollment.status === 'Refunded' ? 'text-red-600' : 'text-slate-900'
                        }`}>
                          {enrollment.status === 'Refunded' ? '-' : '+'}₹{enrollment.amount.toFixed(2)}
                        </p>
                        <p className="text-xs text-slate-500">{enrollment.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Add Course Modal */}
      {showAddCourse && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-2xl font-black">Add New Course</h2>
              <button onClick={() => setShowAddCourse(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Course Title</label>
                <input type="text" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="Enter course title" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                  <select className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option>Development</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Business</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Price</label>
                  <input type="number" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" placeholder="₹0.00" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                <textarea className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none h-24" placeholder="Course description..."></textarea>
              </div>
            </div>
            <div className="p-6 border-t border-slate-200 flex justify-end gap-3">
              <button onClick={() => setShowAddCourse(false)} className="px-6 py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50">Cancel</button>
              <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90">Create Course</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
