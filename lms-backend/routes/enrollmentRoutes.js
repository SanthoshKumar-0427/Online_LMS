const express = require("express");
const Enrollment = require("../models/Enrollment");
const jwt = require("jsonwebtoken");

const router = express.Router();

// ✅ Enroll in a course
router.post("/enroll", async (req, res) => {

  try {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "No token"
      });
    }

    const user = jwt.verify(token, "mysecretkey");

    // Prevent duplicate enrollment
    const existingEnrollment = await Enrollment.findOne({
      userId: user.id,
      courseId: req.body.courseId
    });

    if (existingEnrollment) {
      return res.status(400).json({
        message: "Already enrolled"
      });
    }

    // Create enrollment
    const enrollment = new Enrollment({
      userId: user.id,
      courseId: req.body.courseId
    });

    await enrollment.save();

    res.status(201).json({
      message: "Enrollment successful"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// ✅ My Courses
router.get("/my-courses", async (req, res) => {

  try {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "No token"
      });
    }

    const user = jwt.verify(token, "mysecretkey");

    const enrollments = await Enrollment.find({
      userId: user.id
    }).populate("courseId");

    res.json(enrollments);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;