import mongoose from "mongoose";
import dotenv from "dotenv";
import Subject from "./models/Subject.js";

dotenv.config();

const subjects = [
  { subject_name: "Tamil" },
  { subject_name: "English" },
  { subject_name: "Maths" },
  { subject_name: "Science" },
  { subject_name: "Social" },
];

const seedSubjects = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");

    // Remove existing subjects
    await Subject.deleteMany({});
    console.log("Existing subjects deleted");

    // Insert new subjects
    await Subject.insertMany(subjects);
    console.log("✅ Subjects seeded successfully");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding subjects:", err);
  }
};

seedSubjects();
