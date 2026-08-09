const Note = require("../models/Note");

const createNote = async (req, res) => {
  try {
    const note = await Note.create({
      title: req.body.title,
      content: req.body.content,
      user: req.user.id,
    });
    return res.status(201).json({
      message: "note created successfull",
      note,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Failed to create note",
    });
  }
};

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user.id,
    });
    return res.status(200).json({
      message: "Notes fetched successfully",
      notes,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Failed to fetch notes",
    });
  }
};

module.exports = { createNote, getNotes };
