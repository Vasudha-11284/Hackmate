const Request = require("../models/Request");

// Send Request
exports.sendRequest = async (req, res) => {
  const { receiverId } = req.body;

  const existing = await Request.findOne({
    sender: req.user,
    receiver: receiverId
  });

  if (existing)
    return res.status(400).json({ message: "Already sent" });

  const request = await Request.create({
    sender: req.user,
    receiver: receiverId
  });

  res.json(request);
};

// Get Incoming Requests
exports.getIncoming = async (req, res) => {
  const requests = await Request.find({
    receiver: req.user,
    status: "pending"
  }).populate("sender", "name techStack github linkedin");

  res.json(requests);
};

// Accept Request
exports.acceptRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);

  request.status = "accepted";
  await request.save();

  res.json({ message: "Request Accepted" });
};

// Sent but not accepted
exports.getSentPending = async (req, res) => {
  const requests = await Request.find({
    sender: req.user,
    status: "pending"
  }).populate("receiver", "name techStack github linkedin");

  res.json(requests);
};

// Accepted connections
exports.getAccepted = async (req, res) => {
  const requests = await Request.find({
    $or: [
      { sender: req.user },
      { receiver: req.user }
    ],
    status: "accepted"
  })
    .populate("sender", "name techStack")
    .populate("receiver", "name techStack");

  res.json(requests);
};