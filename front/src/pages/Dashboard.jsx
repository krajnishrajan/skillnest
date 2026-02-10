import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const categories = [
  { name: 'Programming', icon: 'terminal' },
  { name: 'Design', icon: 'palette' },
  { name: 'Business', icon: 'work' },
  { name: 'Marketing', icon: 'campaign' },
  { name: 'Data Science', icon: 'analytics' }
];

const skillLevels = ['Beginner', 'Intermediate', 'Advanced'];
const durations = [
  { label: '< 2 hours', value: '<2' },
  { label: '2 - 10 hours', value: '2-10' },
  { label: '10+ hours', value: '10+' }
];

// Mock courses data for testing
const MOCK_COURSES = [
  {
    _id: '1',
    title: 'Advanced React Patterns & Performance Tuning',
    description: 'Master high-level React concepts including compound components, render props, and advanced optimization techniques.',
    category: 'Programming',
    level: 'Intermediate',
    duration: 8.5,
    price: 84.99,
    originalPrice: 129.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACLotY81rrVk7JiKHoX-AdXRzJ5LiqLVSLh8BHC6cubHddZ33E8_ldb22hu29kzgb6N_in6SW9TAPWzhcsGBGUw7OtozikWQNvQdiu-oCprrD3FipLsA_Soxje18a7bHiUpws6qwLtHoxuiRGabUqWYvv-TmqxQ1nQA7BO6tGSVbJOMfNh1jsRjhmstPZAit1zySs7Qmywga1PmN36_YNy_ydzbJzfCYLjn_sx0Tx3DUuf7vqlm51hiR4OrnWHlkgv_mWx7QkMlcSE',
    rating: 4.9,
    instructor: 'Sarah Jenkins',
    isBestSeller: true
  },
  {
    _id: '2',
    title: 'Python for Machine Learning: Zero to Hero',
    description: 'Everything you need to know about Scikit-Learn, Pandas, and NumPy for data science and machine learning.',
    category: 'Data Science',
    level: 'Beginner',
    duration: 12.2,
    price: 49.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlIkqkqi9cJ5Fg_zIvgBMXeEUgmzTHWAxozV-GE2Q2ADw36O88tlgdvT_N5JjiiNjEwazTYyPm2Bd-Fglz6G0xl1B-gVy0SpfHj2AIySmqsamN4O-C08MrefDqhuYKd0o7HU967yLjGojLSYI-lLf_fRJ0iiEGjSbFhzqTwbFlWHdVXwdQ-xusixERxhvLiA8-yuA-qoivV-4fXt9taE6lnesyil2hS5rYNxW8iiq8JOVVqt4SThzgz4IgccsBgwLiDwut0bk54Qx0',
    rating: 4.7,
    instructor: 'Marcus T.',
    isBestSeller: false
  },
  {
    _id: '3',
    title: 'Microservices with Node.js and Docker',
    description: 'Build, deploy, and scale server-side applications using modern containerization techniques.',
    category: 'Programming',
    level: 'Advanced',
    duration: 15.5,
    price: 109.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNtl7VA1LKdgKLIEtysKZsC_DTO1M-cBwQfito7bKbhKMagT24GHBjXKcZvQCD3FxXGZCkVwbtjz7dGt7vUkXHOqVVVlsFbboZSGKQpucJIb4-KlVAIGjGsPpFipAezNxJI1ULpaXoqGshEVhigRpj1ohrLCvOcwc3Nzk-LhNtchTXp7lxoR88M3oy5GuomcY7LaSgGU6O6AxHvdFLLRZQpbQWuqFVQ3x1nRYMBaCbsQQiAHiP3nnA6N4nFZrybDesUcCuX_4Bij3Q',
    rating: 4.8,
    instructor: 'Elena Gomez',
    isBestSeller: false
  },
  {
    _id: '4',
    title: 'Ethical Hacking: The Complete Bootcamp',
    description: 'Learn to hack like a pro and secure your systems from advanced cybersecurity threats.',
    category: 'Programming',
    level: 'Intermediate',
    duration: 24.0,
    price: 79.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrdDRZbZ-0N1AtdQEj_-8UaBYd2BQkhKT1GA753HULZJ_cFP3VBOMJGqown8jQaiF43FAyGHBGfSt9HSRW8oOQe0DV9Qeh6X7JRsxBXQhgedMk676B44b4YWtTesJPiXYJcno-0-rShJeu7uXdf_Zc8sEDZCryV0NOS9BSSLc7VKg8nXKxftZglO3i1EWUT4z5s-XwYSojRXz8F_yVwV2kSoRGFro2v3MKLbNP-WM_Sx4NtVdMniklclCm_N0Ki8M-YdCcYP56KDm0',
    rating: 4.6,
    instructor: 'Kai Johnson',
    isBestSeller: false
  },
  {
    _id: '5',
    title: 'SwiftUI for iOS 17: Mastering Animations',
    description: 'Deep dive into custom layouts and high-performance animations with SwiftUI.',
    category: 'Programming',
    level: 'Advanced',
    duration: 10.5,
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=400',
    rating: 4.9,
    instructor: 'David Chen',
    isBestSeller: false
  },
  {
    _id: '6',
    title: 'AWS Certified Solutions Architect Associate',
    description: 'Pass the SAA-C03 exam with hands-on labs and real-world architecture scenarios.',
    category: 'Programming',
    level: 'Intermediate',
    duration: 32.0,
    price: 12.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
    rating: 4.8,
    instructor: 'James Wilson',
    isBestSeller: false
  },
  {
    _id: '7',
    title: 'UI Design Fundamentals',
    description: 'Master the essentials of user interface design including color theory, typography, and layout principles.',
    category: 'Design',
    level: 'Beginner',
    duration: 6.0,
    price: 49.00,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
    rating: 4.7,
    instructor: 'Sarah Jenkins',
    isBestSeller: true
  },
  {
    _id: '8',
    title: 'Figma Masterclass: From Beginner to Pro',
    description: 'Complete guide to Figma including components, auto-layout, prototyping and design systems.',
    category: 'Design',
    level: 'Intermediate',
    duration: 14.0,
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400',
    rating: 4.9,
    instructor: 'Maria Garcia',
    isBestSeller: true
  },
  {
    _id: '9',
    title: 'Digital Marketing 101',
    description: 'Complete introduction to digital marketing including SEO, social media, and content strategy.',
    category: 'Marketing',
    level: 'Beginner',
    duration: 8.0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
    rating: 4.5,
    instructor: 'Elena Gomez',
    isBestSeller: false
  },
  {
    _id: '10',
    title: 'Startup Fundamentals: From Idea to Launch',
    description: 'Everything you need to launch your startup including business models, funding, and scaling.',
    category: 'Business',
    level: 'Beginner',
    duration: 10.0,
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=400',
    rating: 4.7,
    instructor: 'Robert Kim',
    isBestSeller: false
  },
  {
    _id: '11',
    title: 'Deep Learning with TensorFlow 2.0',
    description: 'Build neural networks, CNNs, RNNs and more with the latest TensorFlow framework.',
    category: 'Data Science',
    level: 'Advanced',
    duration: 20.0,
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
    rating: 4.9,
    instructor: 'Dr. Andrew Ng',
    isBestSeller: true
  },
  {
    _id: '12',
    title: 'SQL for Data Analysis',
    description: 'Master SQL queries, joins, subqueries, and window functions for data analytics.',
    category: 'Data Science',
    level: 'Beginner',
    duration: 6.0,
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1489875347897-49f64b51c1f8?w=400',
    rating: 4.6,
    instructor: 'Mike Johnson',
    isBestSeller: false
  }
];

const Dashboard = () => {
  const { user, logout, MOCK_MODE } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMyCourses, setShowMyCourses] = useState(false);
  const profileMenuRef = useRef(null);
  const [filters, setFilters] = useState({
    category: '',
    level: '',
    duration: '',
    search: '',
    sort: 'popular'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0
  });

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [filters, pagination.page]);

  // Fetch enrolled courses from backend
  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      try {
        const response = await axios.get(`${API_URL}/users/enrolled`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        // Store the course objects, not just IDs
        setEnrolledCourses(response.data.map(course => course._id));
      } catch (error) {
        console.error('Error fetching enrolled courses:', error);
      }
    };
    fetchEnrolledCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    
    if (MOCK_MODE) {
      let filtered = [...MOCK_COURSES];
      
      if (filters.category) {
        filtered = filtered.filter(c => c.category === filters.category);
      }
      if (filters.level) {
        filtered = filtered.filter(c => c.level === filters.level);
      }
      if (filters.duration) {
        if (filters.duration === '<2') {
          filtered = filtered.filter(c => c.duration < 2);
        } else if (filters.duration === '2-10') {
          filtered = filtered.filter(c => c.duration >= 2 && c.duration <= 10);
        } else if (filters.duration === '10+') {
          filtered = filtered.filter(c => c.duration > 10);
        }
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(c => 
          c.title.toLowerCase().includes(search) ||
          c.description.toLowerCase().includes(search) ||
          c.instructor.toLowerCase().includes(search)
        );
      }
      
      if (filters.sort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (filters.sort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (filters.sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      }
      
      setCourses(filtered);
      setPagination({ page: 1, pages: 1, total: filtered.length });
      setLoading(false);
      return;
    }

    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.level) params.append('level', filters.level);
      if (filters.duration) params.append('duration', filters.duration);
      if (filters.search) params.append('search', filters.search);
      if (filters.sort) params.append('sort', filters.sort);
      params.append('page', pagination.page);

      const response = await axios.get(`${API_URL}/courses?${params}`);
      setCourses(response.data.courses);
      setPagination(prev => ({
        ...prev,
        pages: response.data.pages,
        total: response.data.total
      }));
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    if (MOCK_MODE) {
      if (enrolledCourses.includes(courseId)) {
        alert('Already enrolled in this course!');
        return;
      }
      setEnrolledCourses([...enrolledCourses, courseId]);
      alert('Successfully enrolled!');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/users/enroll/${courseId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEnrolledCourses([...enrolledCourses, courseId]);
      alert('Successfully enrolled!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to enroll');
    }
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      level: '',
      duration: '',
      search: '',
      sort: 'popular'
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const getEnrolledCourseDetails = () => {
    return courses.filter(c => enrolledCourses.includes(c._id));
  };

  const activeFilters = [];
  if (filters.level) activeFilters.push({ type: 'level', value: filters.level });
  if (filters.duration) activeFilters.push({ type: 'duration', value: durations.find(d => d.value === filters.duration)?.label });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* My Courses Modal */}
      {showMyCourses && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black">My Courses</h2>
                <p className="text-slate-500 text-sm">{enrolledCourses.length} courses enrolled</p>
              </div>
              <button
                onClick={() => setShowMyCourses(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {enrolledCourses.length === 0 ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">school</span>
                  <h3 className="text-lg font-bold text-slate-700 mb-2">No courses yet</h3>
                  <p className="text-slate-500">Start learning by enrolling in a course!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {getEnrolledCourseDetails().map((course) => (
                    <div key={course._id} className="flex gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-32 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-primary uppercase">{course.category}</span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="text-xs text-slate-500">{course.level}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">{course.title}</h3>
                        <p className="text-sm text-slate-500 line-clamp-1">{course.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            {course.duration} hrs
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">person</span>
                            {course.instructor}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-primary/90 transition-all">
                          Continue
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined text-xl">school</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight">SkillNest</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary">Explore</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary">Mentors</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary">Business</a>
            </div>
          </div>
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <span className="material-symbols-outlined text-xl">search</span>
              </span>
              <input
                type="text"
                placeholder="Search for courses, authors, or skills..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="w-full pl-12 pr-4 py-2.5 bg-slate-100 border-0 rounded-full text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            {MOCK_MODE && (
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">
                Test Mode
              </span>
            )}
            {/* My Courses Button in Header */}
            <button 
              onClick={() => setShowMyCourses(true)}
              className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary px-3 py-2 rounded-lg hover:bg-slate-100 transition-all"
            >
              <span className="material-symbols-outlined text-xl">play_circle</span>
              My Courses
              {enrolledCourses.length > 0 && (
                <span className="bg-primary text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {enrolledCourses.length}
                </span>
              )}
            </button>
            <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            {/* Profile Dropdown */}
            <div className="relative" ref={profileMenuRef}>
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 hover:bg-slate-100 p-1.5 rounded-lg transition-all"
              >
                <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="material-symbols-outlined text-slate-400 text-xl">
                  {showProfileMenu ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              
              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-slate-100">
                    <p className="font-bold text-slate-900">{user?.name || 'Test User'}</p>
                    <p className="text-sm text-slate-500">{user?.email || 'test@test.com'}</p>
                  </div>
                  <div className="py-2">
                    <button 
                      onClick={() => { setShowMyCourses(true); setShowProfileMenu(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-all"
                    >
                      <span className="material-symbols-outlined text-xl text-slate-500">play_circle</span>
                      My Courses
                      {enrolledCourses.length > 0 && (
                        <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          {enrolledCourses.length}
                        </span>
                      )}
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-all">
                      <span className="material-symbols-outlined text-xl text-slate-500">bookmark</span>
                      Saved Courses
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-all">
                      <span className="material-symbols-outlined text-xl text-slate-500">settings</span>
                      Settings
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-all">
                      <span className="material-symbols-outlined text-xl text-slate-500">help</span>
                      Help Center
                    </button>
                  </div>
                  <div className="border-t border-slate-100 pt-2">
                    <button 
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-all"
                    >
                      <span className="material-symbols-outlined text-xl">logout</span>
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-[1600px] mx-auto px-6 py-8 flex gap-8">
        {/* Sidebar */}
        <aside className="w-64 shrink-0">
          <div className="sticky top-24">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setFilters(prev => ({ ...prev, category: prev.category === cat.name ? '' : cat.name }))}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    filters.category === cat.name
                      ? 'bg-primary text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Skill Level</h3>
                {filters.level && (
                  <button onClick={() => setFilters(prev => ({ ...prev, level: '' }))} className="text-xs text-primary font-semibold">
                    Clear
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {skillLevels.map((level) => (
                  <label key={level} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.level === level}
                      onChange={() => setFilters(prev => ({ ...prev, level: prev.level === level ? '' : level }))}
                      className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-slate-700">{level}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Duration</h3>
              <div className="space-y-2">
                {durations.map((dur) => (
                  <label key={dur.value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="duration"
                      checked={filters.duration === dur.value}
                      onChange={() => setFilters(prev => ({ ...prev, duration: dur.value }))}
                      className="w-4 h-4 border-slate-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-slate-700">{dur.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={clearFilters}
              className="w-full mt-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all"
            >
              Clear All Filters
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-black">
                {filters.category || 'All'} Courses
              </h1>
              <p className="text-slate-500 text-sm">Showing {pagination.total} results</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500">Sort by:</span>
              <select
                value={filters.sort}
                onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
                className="px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="flex items-center gap-2 mb-6">
              {activeFilters.map((filter, i) => (
                <span key={i} className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {filter.value}
                  <button onClick={() => setFilters(prev => ({ ...prev, [filter.type]: '' }))}>
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </span>
              ))}
              <button onClick={clearFilters} className="text-sm text-primary font-medium hover:underline">
                Clear all
              </button>
            </div>
          )}

          {/* Course Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course._id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
                  <Link to={`/course/${course._id}`} className="block">
                    <div className="relative">
                      <img
                        src={course.image || 'https://via.placeholder.com/400x200'}
                        alt={course.title}
                        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {course.isBestSeller && (
                        <span className="absolute top-3 left-3 bg-slate-900 text-white text-xs font-bold px-2.5 py-1 rounded">
                          BEST SELLER
                        </span>
                      )}
                      {enrolledCourses.includes(course._id) && (
                        <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">check</span>
                          Enrolled
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">{course.category}</span>
                        <div className="flex items-center gap-1 text-amber-500">
                          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="text-sm font-bold">{course.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-bold text-slate-900 mb-2 line-clamp-2">{course.title}</h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          {course.duration} hrs
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                          {course.level}
                        </span>
                      </div>
                    </div>
                  </Link>
                  <div className="px-5 pb-5 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-slate-900">
                        {course.price === 0 ? 'Free' : `₹${course.price}`}
                      </span>
                      {course.originalPrice && (
                        <span className="ml-2 text-sm text-slate-400 line-through">₹{course.originalPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={(e) => { e.preventDefault(); enrolledCourses.includes(course._id) ? setShowMyCourses(true) : handleEnroll(course._id); }}
                      className={`text-sm font-bold px-4 py-2 rounded-lg transition-all ${
                        enrolledCourses.includes(course._id)
                          ? 'bg-green-500 text-white hover:bg-green-600'
                          : 'bg-primary text-white hover:bg-primary/90'
                      }`}
                    >
                      {enrolledCourses.includes(course._id) ? 'Continue' : 'Enroll Now'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
                disabled={pagination.page === 1}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 disabled:opacity-50"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              {[...Array(Math.min(5, pagination.pages))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPagination(prev => ({ ...prev, page: pageNum }))}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm ${
                      pagination.page === pageNum
                        ? 'bg-primary text-white'
                        : 'border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: Math.min(pagination.pages, prev.page + 1) }))}
                disabled={pagination.page === pagination.pages}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 disabled:opacity-50"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
