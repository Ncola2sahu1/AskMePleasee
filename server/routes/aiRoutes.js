const express = require("express");

const router = express.Router();

const {
    planTrip,
    chatWithAI
} = require("../controllers/aiController");

router.post("/plan-trip", planTrip);
router.post("/chat", chatWithAI);

module.exports = router;