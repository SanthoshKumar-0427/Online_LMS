const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

router.get("/:category", async (req, res) => {

  try {

    const courses = await Course.find({
      category: req.params.category
    });

    res.json(courses);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;