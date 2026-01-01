exports.parentApprove = async (req, res) => {
  const outpass = await Outpass.findById(req.params.id);

  if (outpass.approvals.parent.status !== "PENDING") {
    return res.status(400).json({ message: "Already decided" });
  }

  outpass.approvals.parent = {
    status: "APPROVED",
    approvedAt: new Date()
  };

  await outpass.save();
  res.json({ message: "Parent approved" });
};
