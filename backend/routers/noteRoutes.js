const express = require("express");
const router = express.Router();

const authenticateToken = require("../middlewares/authenticateToken");
const {
  createNote,
  getNotes,
  getNote,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

router.post("/createNote", authenticateToken, createNote);
router.get("/getNotes", authenticateToken, getNotes);
router.get("/getNote/:id", authenticateToken, getNote);
router.put("/updateNote/:id", authenticateToken, updateNote);
router.delete("/deleteNote/:id", authenticateToken, deleteNote);
module.exports = router;
