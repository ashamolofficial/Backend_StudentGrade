import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  student_name: { type: String, required: true },
  subject_id: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  grade: { type: Number, required: true },
  remarks: { type: String },
});

// Pre-save middleware to calculate remarks automatically
studentSchema.pre("save", function (next) {
  this.remarks = this.grade >= 75 ? "PASS" : "FAIL";
  next();
});

export default mongoose.model("Student", studentSchema);
