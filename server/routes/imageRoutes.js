const express = require("express");

const router = express.Router();

const {
    getDestinationImage,
} = require("../controllers/imageController");

router.get("/", getDestinationImage);

module.exports = router;
