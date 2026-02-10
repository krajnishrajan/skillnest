const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/users/enroll/:courseId
// @desc    Enroll in a course
// @access  Private
router.post('/enroll/:courseId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if already enrolled
    if (user.enrolledCourses.includes(req.params.courseId)) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Add course to user's enrolled courses
    user.enrolledCourses.push(req.params.courseId);
    await user.save();

    // Increment enrolled count
    course.enrolledCount += 1;
    await course.save();

    res.json({ message: 'Successfully enrolled', enrolledCourses: user.enrolledCourses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/enrolled
// @desc    Get user's enrolled courses
// @access  Private
router.get('/enrolled', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('enrolledCourses');
    res.json(user.enrolledCourses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/users/unenroll/:courseId
// @desc    Unenroll from a course
// @access  Private
router.delete('/unenroll/:courseId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Remove course from enrolled
    user.enrolledCourses = user.enrolledCourses.filter(
      c => c.toString() !== req.params.courseId
    );
    await user.save();

    // Decrement enrolled count
    if (course.enrolledCount > 0) {
      course.enrolledCount -= 1;
      await course.save();
    }

    res.json({ message: 'Successfully unenrolled', enrolledCourses: user.enrolledCourses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ================== ADMIN ROUTES ==================

// @route   GET /api/users/admin/all
// @desc    Get all users (admin only)
// @access  Private/Admin
router.get('/admin/all', protect, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').populate('enrolledCourses', 'title price');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/admin/:id
// @desc    Get user by ID (admin only)
// @access  Private/Admin
router.get('/admin/:id', protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password').populate('enrolledCourses');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/admin/:id/role
// @desc    Update user role (admin only)
// @access  Private/Admin
router.put('/admin/:id/role', protect, admin, async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!['student', 'instructor', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/users/admin/:id
// @desc    Delete user (admin only)
// @access  Private/Admin
router.delete('/admin/:id', protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ message: 'Cannot delete your own account' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/admin/stats
// @desc    Get admin dashboard stats
// @access  Private/Admin
router.get('/admin/stats', protect, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments();
    const courses = await Course.find({});
    
    // Calculate total revenue (sum of price * enrolledCount for each course)
    const totalRevenue = courses.reduce((sum, course) => sum + (course.price * course.enrolledCount), 0);
    
    // Get recent enrollments (last 30 days activity estimate)
    const recentUsers = await User.find({
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    }).countDocuments();

    res.json({
      totalUsers,
      totalCourses,
      totalRevenue: Math.round(totalRevenue),
      recentUsers,
      userGrowth: 5, // Placeholder
      courseGrowth: 12, // Placeholder
      revenueGrowth: 8 // Placeholder
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

