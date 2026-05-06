const express = require("express");
const router = express.Router();
const { getNotifications } = require("../controllers/controller");
router.get("/", getNotifications);
module.exports = router;
