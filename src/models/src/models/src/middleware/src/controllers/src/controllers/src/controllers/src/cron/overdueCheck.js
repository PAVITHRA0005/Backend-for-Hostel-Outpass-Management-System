const cron = require("node-cron");

cron.schedule("*/10 * * * *", async () => {
  const overdue = await Outpass.find({
    returnDeadline: { $lt: new Date() },
    returnTime: null,
    "lateReturn.wardenDecision": { $ne: "APPROVED" }
  });

  for (let o of overdue) {
    await User.findByIdAndUpdate(o.studentId, {
      accountStatus: "BLOCKED",
      blockedReason: "Late return without approval"
    });
  }
});
