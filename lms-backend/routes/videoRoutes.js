const express = require("express");
const multer = require("multer");
const streamifier = require("streamifier");
const cloudinary = require("../config/cloudinary");
const Course = require("../models/Course");

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// ✅ Upload Video
router.post("/upload/:courseId", upload.single("video"), async (req, res) => {

  try {

    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "video",
        folder: "lms_videos"
      },
      async (error, result) => {

        if (error) return res.status(500).json(error);

        const course = await Course.findById(req.params.courseId);

        course.videos.push({
          title: req.body.title,
          url: result.secure_url,
          public_id: result.public_id
        });

        await course.save();

        res.json({ message: "Video uploaded", result });

      }
    );

    streamifier.createReadStream(req.file.buffer).pipe(stream);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});

module.exports = router;