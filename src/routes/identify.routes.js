const express = require("express");
const router = express.Router();

const { identifyContact } = require("../controllers/identify.controller");

router.post("/", identifyContact);

module.exports = router;