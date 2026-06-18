const express = require("express");
const PDFDocument = require("pdfkit");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.get("/generate/:courseName", async (req, res) => {

  try {

    // ✅ Get token from query
    const token = req.query.token;

    if (!token) {
      return res.status(401).json({
        message: "No token provided"
      });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, "mysecretkey");

    // ✅ Get real user from DB
    const student = await User.findById(decoded.id);

    if (!student) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const studentName = student.name;
    const courseName = req.params.courseName;

    // ✅ Create PDF
    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=certificate.pdf"
    );

    doc.pipe(res);

    // ===== DESIGN START =====
    doc.fontSize(30).fillColor("#2c3e50")
      .text("Certificate of Completion", {
        align: "center"
      });

    doc.moveDown(2);

    doc.fontSize(18).fillColor("#000")
      .text("This is to certify that", {
        align: "center"
      });

    doc.moveDown(1.5);

    doc.fontSize(26).fillColor("#2980b9")
      .text(studentName, {
        align: "center"
      });

    doc.moveDown(1.5);

    doc.fontSize(18).fillColor("#000")
      .text("has successfully completed the course", {
        align: "center"
      });

    doc.moveDown(1.5);

    doc.fontSize(22).fillColor("#27ae60")
      .text(courseName, {
        align: "center"
      });

    doc.moveDown(3);

    doc.fontSize(12).fillColor("gray")
      .text(`Certificate ID: LMS-${Date.now()}`, {
        align: "center"
      });

    // ===== DESIGN END =====

    doc.end();

  } catch (error) {

    res.status(401).json({
      message: "Invalid or expired token"
    });

  }

});

module.exports = router;