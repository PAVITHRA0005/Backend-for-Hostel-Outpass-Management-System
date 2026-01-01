exports.requestLateReturn = async (req, res) => {
  const outpass = await Outpass.findById(req.params.id);

  if (!outpass || outpass.outpassType !== "ONE_DAY") {
    return res.status(400).json({ message: "Invalid request" });
  }

  outpass.lateReturn = {
    requested: true,
    reason: req.body.reason,
    wardenDecision: "PENDING"
  };

  await outpass.save();
  res.json({ message: "Late return request sent to warden" });
};
