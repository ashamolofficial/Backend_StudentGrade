import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// Get students with optional search & remarks filter
router.get("/", async (req, res) => {
  try {
    const { search, remarks } = req.query;
    let query = {};
    if (search) query.student_name = { $regex: search, $options: "i" };
    if (remarks) query.remarks = remarks;

    const students = await Student.find(query).populate("subject_id", "subject_name");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add student
router.post("/", async (req, res) => {
  try {
    const { student_name, subject_id, grade } = req.body;
    const newStudent = new Student({ student_name, subject_id, grade });
    await newStudent.save();
    const student = await newStudent.populate("subject_id", "subject_name");
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update student
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const { student_name, subject_id, grade } = req.body;
    student.student_name = student_name;
    student.subject_id = subject_id;
    student.grade = grade;
    await student.save();

    const updatedStudent = await student.populate("subject_id", "subject_name");
    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete student
router.delete("/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
