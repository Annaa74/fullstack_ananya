const express = require('express');
const router = express.Router();
const Course = require('../models/course');

// CREATE - Show new course form
router.get('/course/new', (req, res) => {
  res.render('courses/new');
});

// CREATE - Handle form submission
router.post('/courses', async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.redirect('/courses');
  } catch (err) {
    console.error(err);
    res.render('courses/new', { error: 'Failed to create course. Please try again.' });
  }
});

// READ - List all courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find({});
    res.render('courses/index', { courses });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
});

// READ - Show single course
router.get('/courses/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.redirect('/courses');
    }
    res.render('courses/show', { course });
  } catch (err) {
    console.error(err);
    res.redirect('/courses');
  }
});

// EDIT - Show edit form
router.get('/courses/:id/edit', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.redirect('/courses');
    }
    res.render('courses/edit', { course });
  } catch (err) {
    console.error(err);
    res.redirect('/courses');
  }
});

// EDIT - Handle form submission
router.put('/courses/:id', async (req, res) => {
  try {
    const { courseName, ...updateData } = req.body;
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!course) {
      return res.redirect('/courses');
    }
    res.redirect(`/courses/${course._id}`);
  } catch (err) {
    console.error(err);
    res.redirect(`/courses/${req.params.id}/edit`);
  }
});

// DELETE - Delete course
router.delete('/courses/:id/delete', async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect('/courses');
  } catch (err) {
    console.error(err);
    res.redirect('/courses');
  }
});

module.exports = router;