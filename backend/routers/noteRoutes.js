const express = require("express");
const router = express.Router();

const authenticateToken = require("../middlewares/authenticateToken");
const { createNote, getNotes } = require("../controllers/noteController");

router.post("/createNote", authenticateToken, createNote);
router.get("/getNotes", authenticateToken, getNotes);
module.exports = router;
