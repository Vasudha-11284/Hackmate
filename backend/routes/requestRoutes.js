const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  sendRequest,
  getIncoming,
  acceptRequest,
  getSentPending,
  getAccepted
} = require("../controllers/requestController");

router.post("/send", auth, sendRequest);
router.get("/incoming", auth, getIncoming);
router.put("/accept/:id", auth, acceptRequest);
router.get("/sent", auth, getSentPending);
router.get("/accepted", auth, getAccepted);

module.exports = router;