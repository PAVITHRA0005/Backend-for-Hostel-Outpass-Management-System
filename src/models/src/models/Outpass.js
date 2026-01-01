const mongoose = require("mongoose");

const approvalSchema = {
  status: {
    type: String,
    enum: ["PENDING", "APPROVED", "REJECTED"],
    default: "PENDING"
  },
  remark: String,
  approvedAt: Date
};

const outpassSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  outpassType: {
    type: String,
    enum: ["ONE_DAY", "NATIVE"],
    required: true
  },

  reason: { type: String, required: true },

  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },

  returnDeadline: Date, // 6 PM for one-day pass

  approvals: {
    parent: approvalSchema,
    faculty: approvalSchema,
    hod: approvalSchema,     // ONLY for Native pass
    warden: approvalSchema
  },

  exitTime: Date,
  returnTime: Date,

  isOverdue: { type: Boolean, default: false },

  lateReturn: {
    requested: { type: Boolean, default: false },
    reason: String,
    wardenDecision: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"]
    },
    decidedAt: Date
  }
}, { timestamps: true });

module.exports = mongoose.model("Outpass", outpassSchema);
