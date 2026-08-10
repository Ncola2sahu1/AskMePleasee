const express = require("express");

const router = express.Router();

const { fetchRoute } = require("../controllers/routeController");

router.get("/", fetchRoute);

module.exports = router;