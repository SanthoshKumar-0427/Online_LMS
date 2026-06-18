const express = require("express");
const Quiz = require("../models/Quiz");

const router = express.Router();

// Get quizzes for a course
router.get("/:courseId", async (req, res) => {

  try {

    const quizzes = await Quiz.find({
      courseId: req.params.courseId
    });

    res.json(quizzes);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

// Add a quiz
router.post("/", async (req, res) => {

  try {

    const newQuiz = new Quiz({
      courseId: req.body.courseId,
      question: req.body.question,
      options: req.body.options,
      answer: req.body.answer
    });

    const savedQuiz = await newQuiz.save();

    res.status(201).json(savedQuiz);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;