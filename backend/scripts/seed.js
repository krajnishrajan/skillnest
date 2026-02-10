const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('../models/Course');
const User = require('../models/User');

dotenv.config();

const courses = [
  // Programming Category
  {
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
    isBestSeller: true,
    enrolledCount: 1250
  },
  {
    title: 'Python for Machine Learning: Zero to Hero',
    description: 'Everything you need to know about Scikit-Learn, Pandas, and NumPy for data science and machine learning.',
    category: 'Data Science',
    level: 'Beginner',
    duration: 12.2,
    price: 49.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlIkqkqi9cJ5Fg_zIvgBMXeEUgmzTHWAxozV-GE2Q2ADw36O88tlgdvT_N5JjiiNjEwazTYyPm2Bd-Fglz6G0xl1B-gVy0SpfHj2AIySmqsamN4O-C08MrefDqhuYKd0o7HU967yLjGojLSYI-lLf_fRJ0iiEGjSbFhzqTwbFlWHdVXwdQ-xusixERxhvLiA8-yuA-qoivV-4fXt9taE6lnesyil2hS5rYNxW8iiq8JOVVqt4SThzgz4IgccsBgwLiDwut0bk54Qx0',
    rating: 4.7,
    instructor: 'Marcus T.',
    isBestSeller: false,
    enrolledCount: 980
  },
  {
    title: 'Microservices with Node.js and Docker',
    description: 'Build, deploy, and scale server-side applications using modern containerization techniques.',
    category: 'Programming',
    level: 'Advanced',
    duration: 15.5,
    price: 109.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNtl7VA1LKdgKLIEtysKZsC_DTO1M-cBwQfito7bKbhKMagT24GHBjXKcZvQCD3FxXGZCkVwbtjz7dGt7vUkXHOqVVVlsFbboZSGKQpucJIb4-KlVAIGjGsPpFipAezNxJI1ULpaXoqGshEVhigRpj1ohrLCvOcwc3Nzk-LhNtchTXp7lxoR88M3oy5GuomcY7LaSgGU6O6AxHvdFLLRZQpbQWuqFVQ3x1nRYMBaCbsQQiAHiP3nnA6N4nFZrybDesUcCuX_4Bij3Q',
    rating: 4.8,
    instructor: 'Elena Gomez',
    isBestSeller: false,
    enrolledCount: 720
  },
  {
    title: 'Ethical Hacking: The Complete Bootcamp',
    description: 'Learn to hack like a pro and secure your systems from advanced cybersecurity threats.',
    category: 'Programming',
    level: 'Intermediate',
    duration: 24.0,
    price: 79.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrdDRZbZ-0N1AtdQEj_-8UaBYd2BQkhKT1GA753HULZJ_cFP3VBOMJGqown8jQaiF43FAyGHBGfSt9HSRW8oOQe0DV9Qeh6X7JRsxBXQhgedMk676B44b4YWtTesJPiXYJcno-0-rShJeu7uXdf_Zc8sEDZCryV0NOS9BSSLc7VKg8nXKxftZglO3i1EWUT4z5s-XwYSojRXz8F_yVwV2kSoRGFro2v3MKLbNP-WM_Sx4NtVdMniklclCm_N0Ki8M-YdCcYP56KDm0',
    rating: 4.6,
    instructor: 'Kai Johnson',
    isBestSeller: false,
    enrolledCount: 650
  },
  {
    title: 'SwiftUI for iOS 17: Mastering Animations',
    description: 'Deep dive into custom layouts and high-performance animations with SwiftUI.',
    category: 'Programming',
    level: 'Advanced',
    duration: 10.5,
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=400',
    rating: 4.9,
    instructor: 'David Chen',
    isBestSeller: false,
    enrolledCount: 420
  },
  {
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
    isBestSeller: false,
    enrolledCount: 1800
  },
  // Design Category
  {
    title: 'UI Design Fundamentals',
    description: 'Master the essentials of user interface design including color theory, typography, and layout principles.',
    category: 'Design',
    level: 'Beginner',
    duration: 6.0,
    price: 49.00,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
    rating: 4.7,
    instructor: 'Sarah Jenkins',
    isBestSeller: true,
    enrolledCount: 2100
  },
  {
    title: 'Figma Masterclass: From Beginner to Pro',
    description: 'Complete guide to Figma including components, auto-layout, prototyping and design systems.',
    category: 'Design',
    level: 'Intermediate',
    duration: 14.0,
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400',
    rating: 4.9,
    instructor: 'Maria Garcia',
    isBestSeller: true,
    enrolledCount: 1650
  },
  {
    title: 'Motion Design with After Effects',
    description: 'Create stunning animations and motion graphics for web, mobile, and video projects.',
    category: 'Design',
    level: 'Intermediate',
    duration: 18.0,
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
    rating: 4.6,
    instructor: 'Alex Thompson',
    isBestSeller: false,
    enrolledCount: 890
  },
  // Business Category
  {
    title: 'Digital Marketing 101',
    description: 'Complete introduction to digital marketing including SEO, social media, and content strategy.',
    category: 'Marketing',
    level: 'Beginner',
    duration: 8.0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
    rating: 4.5,
    instructor: 'Elena Gomez',
    isBestSeller: false,
    enrolledCount: 3200
  },
  {
    title: 'Startup Fundamentals: From Idea to Launch',
    description: 'Everything you need to launch your startup including business models, funding, and scaling.',
    category: 'Business',
    level: 'Beginner',
    duration: 10.0,
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=400',
    rating: 4.7,
    instructor: 'Robert Kim',
    isBestSeller: false,
    enrolledCount: 920
  },
  {
    title: 'Financial Modeling in Excel',
    description: 'Build professional financial models for valuation, forecasting, and investment analysis.',
    category: 'Business',
    level: 'Intermediate',
    duration: 12.0,
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400',
    rating: 4.8,
    instructor: 'Jennifer Lee',
    isBestSeller: true,
    enrolledCount: 1100
  },
  // Data Science Category
  {
    title: 'Deep Learning with TensorFlow 2.0',
    description: 'Build neural networks, CNNs, RNNs and more with the latest TensorFlow framework.',
    category: 'Data Science',
    level: 'Advanced',
    duration: 20.0,
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
    rating: 4.9,
    instructor: 'Dr. Andrew Ng',
    isBestSeller: true,
    enrolledCount: 2800
  },
  {
    title: 'SQL for Data Analysis',
    description: 'Master SQL queries, joins, subqueries, and window functions for data analytics.',
    category: 'Data Science',
    level: 'Beginner',
    duration: 6.0,
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1489875347897-49f64b51c1f8?w=400',
    rating: 4.6,
    instructor: 'Mike Johnson',
    isBestSeller: false,
    enrolledCount: 1450
  },
  {
    title: 'Data Visualization with Tableau',
    description: 'Create interactive dashboards and compelling visualizations with Tableau Desktop.',
    category: 'Data Science',
    level: 'Intermediate',
    duration: 8.0,
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
    rating: 4.7,
    instructor: 'Lisa Wang',
    isBestSeller: false,
    enrolledCount: 780
  },
  // Marketing Category
  {
    title: 'Social Media Marketing Mastery',
    description: 'Build a powerful social media presence across Instagram, TikTok, LinkedIn and more.',
    category: 'Marketing',
    level: 'Intermediate',
    duration: 10.0,
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
    rating: 4.5,
    instructor: 'Emma Davis',
    isBestSeller: false,
    enrolledCount: 1200
  },
  {
    title: 'Google Ads Certification Prep',
    description: 'Prepare for Google Ads certification with hands-on campaigns and exam strategies.',
    category: 'Marketing',
    level: 'Beginner',
    duration: 7.0,
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=400',
    rating: 4.6,
    instructor: 'Tom Wilson',
    isBestSeller: false,
    enrolledCount: 890
  },
  {
    title: 'Email Marketing & Automation',
    description: 'Build high-converting email campaigns with Mailchimp, ConvertKit, and Klaviyo.',
    category: 'Marketing',
    level: 'Intermediate',
    duration: 5.0,
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400',
    rating: 4.4,
    instructor: 'Rachel Brown',
    isBestSeller: false,
    enrolledCount: 560
  }
];

// Admin user to seed
const adminUser = {
  name: 'Admin',
  email: 'admin@skillnest.com',
  password: 'admin123',
  role: 'admin'
};

// Test student user to seed
const testUser = {
  name: 'Test Student',
  email: 'student@skillnest.com',
  password: 'student123',
  role: 'student'
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Course.deleteMany({});
    console.log('Cleared existing courses');
    
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Insert courses
    await Course.insertMany(courses);
    console.log(`Inserted ${courses.length} courses`);

    // Create admin user
    const admin = await User.create(adminUser);
    console.log(`Created admin user: ${admin.email}`);

    // Create test student user
    const student = await User.create(testUser);
    console.log(`Created student user: ${student.email}`);

    console.log('\n========================================');
    console.log('Database seeded successfully!');
    console.log('========================================');
    console.log('\nAdmin Credentials:');
    console.log('  Email: admin@skillnest.com');
    console.log('  Password: admin123');
    console.log('\nStudent Credentials:');
    console.log('  Email: student@skillnest.com');
    console.log('  Password: student123');
    console.log('========================================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

