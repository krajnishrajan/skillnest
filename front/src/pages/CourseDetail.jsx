import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Extended mock course data with full details
const MOCK_COURSES = {
  '1': {
    _id: '1',
    title: 'Advanced React Patterns & Performance Tuning',
    description: 'Master high-level React concepts including compound components, render props, and advanced optimization techniques.',
    longDescription: `This comprehensive program is designed for Intermediate to Advanced developers looking to elevate their React skills and production quality. We dive deep into the mechanics of industrial-grade design patterns used by companies like Uber, Airbnb, and Shopify.

You will learn how to create atomic components, manage complex state, and establish a robust architecture that bridges the gap between design and development. By the end of this course, you'll have built a professional-grade React application from scratch.`,
    category: 'Programming',
    level: 'Intermediate',
    duration: 8.5,
    price: 84.99,
    originalPrice: 129.99,
    discount: 35,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACLotY81rrVk7JiKHoX-AdXRzJ5LiqLVSLh8BHC6cubHddZ33E8_ldb22hu29kzgb6N_in6SW9TAPWzhcsGBGUw7OtozikWQNvQdiu-oCprrD3FipLsA_Soxje18a7bHiUpws6qwLtHoxuiRGabUqWYvv-TmqxQ1nQA7BO6tGSVbJOMfNh1jsRjhmstPZAit1zySs7Qmywga1PmN36_YNy_ydzbJzfCYLjn_sx0Tx3DUuf7vqlm51hiR4OrnWHlkgv_mWx7QkMlcSE',
    rating: 4.9,
    reviewCount: 1243,
    instructor: {
      name: 'Sarah Jenkins',
      title: 'Lead Frontend Engineer @ TechFlow',
      experience: '12+ Years Experience',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      bio: 'Sarah is an award-winning UI/UX engineer who has helped scale design teams at three Fortune 500 companies. She specializes in the intersection of design systems and front-end engineering, advocating for a "component-first" mentality across the product lifecycle.'
    },
    isBestSeller: true,
    language: 'English',
    subtitles: true,
    features: {
      videoHours: 22,
      resources: 15,
      lifetime: true,
      mobile: true,
      certificate: true
    },
    learningOutcomes: [
      'Mastering Figma Auto Layout and Advanced Prototyping',
      'Implementing Design Tokens for multi-platform products',
      'Version control and design system governance',
      'Creating scalable documentation for developers',
      'Building accessible components (WCAG 2.1 Compliance)',
      'Bridging the Gap: Handoff strategies for engineering'
    ],
    syllabus: [
      {
        title: 'Introduction to Design Systems',
        lessons: [
          { title: 'What is a Design System?', duration: '12:45' },
          { title: 'Audit & Inventory Analysis', duration: '24:10' }
        ]
      },
      {
        title: 'Foundations & Atoms',
        lessons: [
          { title: 'Color Theory & Palette Creation', duration: '18:30' },
          { title: 'Typography Scale & Hierarchy', duration: '22:15' },
          { title: 'Spacing & Grid Systems', duration: '16:40' }
        ]
      },
      {
        title: 'Complex Components & Variants',
        lessons: [
          { title: 'Building Flexible Card Components', duration: '28:20' },
          { title: 'Form Elements & Validation States', duration: '32:10' },
          { title: 'Navigation Patterns', duration: '24:55' }
        ]
      }
    ],
    modules: 12,
    lectures: 144
  },
  '2': {
    _id: '2',
    title: 'Python for Machine Learning: Zero to Hero',
    description: 'Everything you need to know about Scikit-Learn, Pandas, and NumPy for data science and machine learning.',
    longDescription: `Start your journey into the exciting world of machine learning with Python. This course takes you from absolute beginner to building your own ML models that can make predictions and uncover patterns in data.

You'll master essential libraries like NumPy for numerical computing, Pandas for data manipulation, and Scikit-Learn for building machine learning models. We cover both supervised and unsupervised learning techniques with hands-on projects.`,
    category: 'Data Science',
    level: 'Beginner',
    duration: 12.2,
    price: 49.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlIkqkqi9cJ5Fg_zIvgBMXeEUgmzTHWAxozV-GE2Q2ADw36O88tlgdvT_N5JjiiNjEwazTYyPm2Bd-Fglz6G0xl1B-gVy0SpfHj2AIySmqsamN4O-C08MrefDqhuYKd0o7HU967yLjGojLSYI-lLf_fRJ0iiEGjSbFhzqTwbFlWHdVXwdQ-xusixERxhvLiA8-yuA-qoivV-4fXt9taE6lnesyil2hS5rYNxW8iiq8JOVVqt4SThzgz4IgccsBgwLiDwut0bk54Qx0',
    rating: 4.7,
    reviewCount: 892,
    instructor: {
      name: 'Marcus Thompson',
      title: 'Data Scientist @ DataFlow Inc.',
      experience: '8+ Years Experience',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      bio: 'Marcus has worked on ML projects at Google and Amazon before founding his own AI consulting firm. He has taught over 50,000 students and believes in making complex concepts accessible to everyone.'
    },
    isBestSeller: false,
    language: 'English',
    subtitles: true,
    features: {
      videoHours: 18,
      resources: 12,
      lifetime: true,
      mobile: true,
      certificate: true
    },
    learningOutcomes: [
      'Python fundamentals for data science',
      'Data manipulation with Pandas',
      'Numerical computing with NumPy',
      'Building ML models with Scikit-Learn',
      'Data visualization with Matplotlib',
      'Real-world ML project development'
    ],
    syllabus: [
      {
        title: 'Python Fundamentals',
        lessons: [
          { title: 'Setting Up Your Environment', duration: '10:00' },
          { title: 'Variables and Data Types', duration: '15:30' }
        ]
      },
      {
        title: 'NumPy Essentials',
        lessons: [
          { title: 'Arrays and Operations', duration: '22:00' },
          { title: 'Broadcasting and Vectorization', duration: '18:45' }
        ]
      }
    ],
    modules: 8,
    lectures: 96
  }
};

// Generate default course details for courses without extended data
const getDefaultCourseDetails = (id) => ({
  _id: id,
  title: 'Course Title',
  description: 'Course description goes here.',
  longDescription: 'This comprehensive course covers all the essential topics you need to master this subject. Our expert instructors guide you through practical examples and real-world applications.',
  category: 'Programming',
  level: 'Intermediate',
  duration: 10,
  price: 59.99,
  image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
  rating: 4.5,
  reviewCount: 500,
  instructor: {
    name: 'Expert Instructor',
    title: 'Senior Developer',
    experience: '10+ Years Experience',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    bio: 'An experienced professional dedicated to teaching practical skills.'
  },
  isBestSeller: false,
  language: 'English',
  subtitles: true,
  features: {
    videoHours: 15,
    resources: 10,
    lifetime: true,
    mobile: true,
    certificate: true
  },
  learningOutcomes: [
    'Core concepts and fundamentals',
    'Practical applications',
    'Best practices and patterns',
    'Real-world project experience'
  ],
  syllabus: [
    {
      title: 'Getting Started',
      lessons: [
        { title: 'Introduction', duration: '10:00' },
        { title: 'Setup & Installation', duration: '15:00' }
      ]
    }
  ],
  modules: 6,
  lectures: 48
});

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, MOCK_MODE } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedSections, setExpandedSections] = useState([0]);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      // In mock mode, get course from mock data
      if (MOCK_MODE) {
        const mockCourse = MOCK_COURSES[id] || getDefaultCourseDetails(id);
        setCourse(mockCourse);
        setLoading(false);
        return;
      }
      
      // Fetch from real API
      try {
        const response = await axios.get(`${API_URL}/courses/${id}`);
        // Merge with default course details for missing fields
        const courseData = {
          ...getDefaultCourseDetails(id),
          ...response.data,
          reviewCount: response.data.enrolledCount || 0,
        };
        setCourse(courseData);
        
        // Check if user is enrolled
        const token = localStorage.getItem('token');
        if (token) {
          const enrolledResponse = await axios.get(`${API_URL}/users/enrolled`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const enrolledIds = enrolledResponse.data.map(c => c._id);
          setIsEnrolled(enrolledIds.includes(id));
        }
      } catch (error) {
        console.error('Error fetching course:', error);
        // Fallback to default course details
        setCourse(getDefaultCourseDetails(id));
      } finally {
        setLoading(false);
      }
    };
    
    fetchCourse();
  }, [id, MOCK_MODE]);

  const toggleSection = (index) => {
    setExpandedSections(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    if (isEnrolled) {
      alert('You are already enrolled in this course!');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/users/enroll/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsEnrolled(true);
      alert('Successfully enrolled!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to enroll');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Course not found</h2>
          <Link to="/dashboard" className="text-primary hover:underline">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined text-xl">school</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight">SkillNest</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary">Courses</Link>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary">Mentors</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary">Enterprise</a>
            </div>
          </div>
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <span className="material-symbols-outlined text-xl">search</span>
              </span>
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-12 pr-4 py-2 bg-slate-100 border-0 rounded-full text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary">Dashboard</Link>
                <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              </>
            ) : (
              <>
                <Link to="/auth" className="text-sm font-semibold text-slate-700 hover:text-primary">Sign In</Link>
                <Link to="/auth" className="bg-primary text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-primary/90">
                  Join Free
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-2xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
              <Link to="/dashboard" className="hover:text-white">Courses</Link>
              <span>/</span>
              <span className="text-primary">{course.category}</span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              {course.isBestSeller && (
                <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2 py-1 rounded">
                  BESTSELLER
                </span>
              )}
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-amber-400 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-bold">{course.rating}</span>
                <span className="text-slate-400">({course.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
              {course.title}
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              {course.description}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">schedule</span>
                {course.duration} Hours
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">language</span>
                {course.language}
              </span>
              {course.subtitles && (
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">subtitles</span>
                  Subtitles
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-8">
          {/* Left Content */}
          <div className="flex-1">
            {/* About Section */}
            <section className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h2 className="text-2xl font-black">About this Course</h2>
              </div>
              <div className="prose prose-slate max-w-none">
                {course.longDescription.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-slate-600 leading-relaxed mb-4">{paragraph}</p>
                ))}
              </div>
            </section>

            {/* What You'll Learn */}
            <section className="mb-12">
              <h2 className="text-xl font-bold mb-6">What you will learn</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {course.learningOutcomes.map((outcome, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                    <span className="text-slate-700">{outcome}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Course Syllabus */}
            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Course Syllabus</h2>
                <span className="text-sm text-slate-500">{course.modules} Modules • {course.lectures} Lectures</span>
              </div>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                {course.syllabus.map((section, index) => (
                  <div key={index} className="border-b border-slate-200 last:border-0">
                    <button
                      onClick={() => toggleSection(index)}
                      className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-400">{String(index + 1).padStart(2, '0')}</span>
                        <span className="font-bold text-slate-900">{section.title}</span>
                      </div>
                      <span className="material-symbols-outlined text-slate-400">
                        {expandedSections.includes(index) ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                    {expandedSections.includes(index) && (
                      <div className="bg-slate-50 px-5 pb-5">
                        {section.lessons.map((lesson, lessonIndex) => (
                          <div key={lessonIndex} className="flex items-center justify-between py-3 border-b border-slate-200 last:border-0">
                            <div className="flex items-center gap-3">
                              <span className="material-symbols-outlined text-slate-400 text-lg">play_circle</span>
                              <span className="text-slate-700">{lesson.title}</span>
                            </div>
                            <span className="text-sm text-slate-500">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Instructor */}
            <section className="mb-12">
              <h2 className="text-xl font-bold mb-6">Your Instructor</h2>
              <div className="bg-slate-50 rounded-2xl p-6">
                <div className="flex items-start gap-6">
                  <img
                    src={course.instructor.image}
                    alt={course.instructor.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-1">{course.instructor.name}</h3>
                    <p className="text-sm text-slate-600 mb-1">{course.instructor.title} • {course.instructor.experience}</p>
                    <p className="text-slate-600 mt-4 leading-relaxed">{course.instructor.bio}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <button className="text-slate-500 hover:text-primary">
                        <span className="material-symbols-outlined">language</span>
                      </button>
                      <button className="text-slate-500 hover:text-primary">
                        <span className="material-symbols-outlined">link</span>
                      </button>
                      <button className="text-slate-500 hover:text-primary">
                        <span className="material-symbols-outlined">mail</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar - Sticky Pricing Card */}
          <aside className="w-[380px] shrink-0 hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                {/* Price */}
                <div className="p-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-black text-slate-900">₹{course.price}</span>
                    {course.originalPrice && (
                      <span className="text-lg text-slate-400 line-through">₹{course.originalPrice}</span>
                    )}
                  </div>
                  {course.discount && (
                    <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-6">
                      <span className="material-symbols-outlined text-lg">local_offer</span>
                      {course.discount}% OFF - Ends in 4 hours
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <button
                    onClick={handleEnroll}
                    disabled={isEnrolled}
                    className={`w-full py-4 rounded-xl font-bold text-lg mb-3 transition-all ${
                      isEnrolled
                        ? 'bg-green-500 text-white'
                        : 'bg-primary text-white hover:bg-primary/90'
                    }`}
                  >
                    {isEnrolled ? 'Enrolled!' : 'Enroll Now'}
                  </button>
                  <button className="w-full border border-slate-200 py-4 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all">
                    Add to Cart
                  </button>
                </div>

                {/* Features */}
                <div className="border-t border-slate-200 p-6">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">THIS COURSE INCLUDES:</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="material-symbols-outlined text-slate-500">videocam</span>
                      {course.features.videoHours} hours on-demand video
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="material-symbols-outlined text-slate-500">download</span>
                      {course.features.resources} downloadable resources
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="material-symbols-outlined text-slate-500">all_inclusive</span>
                      Full lifetime access
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="material-symbols-outlined text-slate-500">smartphone</span>
                      Access on mobile and TV
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="material-symbols-outlined text-slate-500">workspace_premium</span>
                      Certificate of completion
                    </div>
                  </div>
                </div>

                {/* Share & Gift */}
                <div className="border-t border-slate-200 p-6">
                  <div className="flex items-center justify-around">
                    <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary text-sm">
                      <span className="material-symbols-outlined">share</span>
                      Share
                    </button>
                    <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary text-sm">
                      <span className="material-symbols-outlined">mail</span>
                      Email
                    </button>
                    <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary text-sm">
                      <span className="material-symbols-outlined">redeem</span>
                      Gift
                    </button>
                  </div>
                </div>

                {/* Guarantee */}
                <div className="border-t border-slate-200 p-6">
                  <div className="flex items-start gap-3 bg-green-50 p-4 rounded-xl">
                    <span className="material-symbols-outlined text-green-600">verified</span>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">30-Day Money-Back Guarantee</p>
                      <p className="text-xs text-slate-500">No questions asked, full refund if not satisfied.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary p-1.5 rounded-lg">
                  <span className="material-symbols-outlined text-xl">school</span>
                </div>
                <span className="text-xl font-extrabold">SkillNest</span>
              </div>
              <p className="text-slate-400 text-sm">
                The premier destination for professional-grade design and development training. Learn from industry leaders.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Browse Courses</a></li>
                <li><a href="#" className="hover:text-white">Mentors</a></li>
                <li><a href="#" className="hover:text-white">SkillNest Business</a></li>
                <li><a href="#" className="hover:text-white">Partner Program</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Discord Community</a></li>
                <li><a href="#" className="hover:text-white">Design Challenges</a></li>
                <li><a href="#" className="hover:text-white">Student Stories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-sm text-slate-400 mb-4">Get weekly design tips and course updates.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                />
                <button className="bg-primary p-2 rounded-lg hover:bg-primary/90">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 flex items-center justify-between text-sm text-slate-500">
            <p>© 2026 SkillNest Learning Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CourseDetail;
