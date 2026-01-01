const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },

  email: { type: String, required: true, unique: true },

  password: { type: String, required: true },

  role: {
    type: String,
    enum: ["student", "parent", "faculty", "hod", "warden", "security"],
    required: true
  },

  department: String, // student, faculty, hod

  studentId: { type: mongoose.Schema.Types.ObjectId }, // for parent

  accountStatus: {
    type: String,
    enum: ["ACTIVE", "BLOCKED"],
    default: "ACTIVE"
  },

  blockedReason: String
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
