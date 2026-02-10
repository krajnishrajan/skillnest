const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a course title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['Programming', 'Design', 'Business', 'Marketing', 'Data Science']
  },
  level: {
    type: String,
    required: [true, 'Please add a skill level'],
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  duration: {
    type: Number, // in hours
    required: [true, 'Please add course duration']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    default: 0
  },
  originalPrice: {
    type: Number,
    default: null
  },
  image: {
    type: String,
    default: ''
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  instructor: {
    type: String,
    required: [true, 'Please add an instructor name']
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  enrolledCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Course', courseSchema);
