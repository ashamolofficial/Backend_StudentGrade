import express from "express";
import Subject from "../models/Subject.js";

const router = express.Router();

// Get all subjects
router.get("/", async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add subject
router.post("/", async (req, res) => {
  try {
    const newSubject = new Subject(req.body);
    await newSubject.save();
    res.json(newSubject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
