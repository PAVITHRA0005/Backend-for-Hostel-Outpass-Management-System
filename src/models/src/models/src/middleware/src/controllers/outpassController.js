const Outpass = require("../models/Outpass");
const User = require("../models/User");

exports.applyOutpass = async (req, res) => {
  const { outpassType, reason, fromDate, toDate } = req.body;

  const student = await User.findById(req.user.id);

  if (student.accountStatus === "BLOCKED") {
    return res.status(403).json({
      message: "Account is blocked. Contact HOD."
    });
  }

  let returnDeadline = null;

  if (outpassType === "ONE_DAY") {
    const deadline = new Date(fromDate);
    deadline.setHours(18, 0, 0, 0); // 6 PM

    returnDeadline = deadline;
  }

  const outpass = await Outpass.create({
    studentId: student._id,
    outpassType,
    reason,
    fromDate,
    toDate,
    returnDeadline,
    approvals: {
      parent: {},
      faculty: {},
      hod: outpassType === "NATIVE" ? {} : undefined,
      warden: {}
    }
  });

  res.status(201).json(outpass);
};
