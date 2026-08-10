const express = require("express");
const { getPhotoGuide } = require("../controllers/photoController");

const router = express.Router();

router.get("/", getPhotoGuide);

module.exports = router;