const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Request", requestSchema);

exports.sendRequest = async (req, res) => {
  const request = await Request.create({
    sender: req.user,
    receiver: req.body.receiverId
  });

  res.json(request);
};

exports.acceptRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);
  request.status = "accepted";
  await request.save();

  res.json(request);
};