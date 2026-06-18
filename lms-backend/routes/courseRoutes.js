const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// GET all courses
router.get("/", async (req, res) => {

  try {

    const courses = await Course.find();

    res.json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// GET single course by ID
router.get("/:id", async (req, res) => {

  try {

    const course = await Course.findById(req.params.id);

    res.json(course);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// Add new course
router.post("/", async (req, res) => {

  try {

    const newCourse = new Course({
      title: req.body.title,
      price: req.body.price,
      description: req.body.description
    });

    const savedCourse = await newCourse.save();

    res.status(201).json(savedCourse);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;