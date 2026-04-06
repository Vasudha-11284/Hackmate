const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET all users
router.get("/", async (req, res) => {
  try {
    const tech = req.query.tech;

    let users;

    if (tech) {
      users = await User.find({
        techStack: tech
      }).select("-password");
    } else {
      users = await User.find().select("-password");
    }

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;