const User = require("../models/User");

exports.getUsers = async (req, res) => {
  const { tech } = req.query;

  let users;

  if (tech) {
    users = await User.find({
      techStack: { $in: [tech] }
    }).select("-password");
  } else {
    users = await User.find().select("-password");
  }

  res.json(users);
};