const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Student name is required"],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [1, "Age must be positive"],
  },
  course: {
    type: String,
    required: [true, "Course is required"],
  },
});

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
