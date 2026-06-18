const express = require("express");
const Review = require("../models/Review");

const router = express.Router();

// Get reviews for a course
router.get("/:courseId", async (req, res) => {

  try {

    const reviews = await Review.find({
      courseId: req.params.courseId
    });

    res.json(reviews);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// Add a review
router.post("/", async (req, res) => {

  try {

    const newReview = new Review({
      courseId: req.body.courseId,
      userName: req.body.userName,
      rating: req.body.rating,
      comment: req.body.comment
    });

    const savedReview = await newReview.save();

    res.status(201).json(savedReview);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;