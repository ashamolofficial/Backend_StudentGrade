import mongoose from "mongoose";
import dotenv from "dotenv";
import Subject from "./models/Subject.js";
import Student from "./models/Student.js";

dotenv.config();

// Sample student names (50)
const studentNames = [
  "Asha","Jaison","Sara","Ravi","Priya","Arun","Kavya","Nithin","Divya","Anu",
  "Vijay","Meera","Siddharth","Anjali","Rahul","Lakshmi","Mani","Deepa","Ajay","Sneha",
  "Rohan","Pooja","Abhi","Neha","Kiran","Shiva","Sonal","Hari","Maya","Raghu",
  "Naveen","Swathi","Aditya","Latha","Varun","Keerthi","Suresh","Aarti","Ganesh","Riya",
  "Rakesh","Divya","Tarun","Anitha","Karthik","Bhavya","Vikas","Sanjana","Arjun","Sana"
];

// Function to generate random number between min and max
const randomGrade = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const seedStudents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");

    // Remove existing students
    await Student.deleteMany({});
    console.log("Existing students deleted");

    // Fetch subjects from DB
    const subjects = await Subject.find();
    if (!subjects.length) {
      console.log("❌ No subjects found. Seed subjects first!");
      process.exit();
    }

    const subjectMap = subjects.map((s) => s._id);

    // Create 50 random students with remarks calculated manually
    const students = studentNames.map((name) => {
      const grade = randomGrade(50, 100);
      return {
        student_name: name,
        subject_id: subjectMap[Math.floor(Math.random() * subjectMap.length)],
        grade,
        remarks: grade >= 75 ? "PASS" : "FAIL", // <-- calculate remarks here
      };
    });

    await Student.insertMany(students);
    console.log("✅ 50 Students seeded successfully with remarks");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding students:", err);
  }
};

seedStudents();
