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

const getNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    return res.status(200).json({
      message: "Note fetched successfully",
      note,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Failed to fetch note",
    });
  }
};

const updateNote = async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        title: req.body.title,
        content: req.body.content,
      },
      {
        new: true,
        runValidators: true,
      },
    );
    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }
    return res.status(200).json({
      message: "Note updated successfully",
    });
  } catch (err) {
    console.log(err);
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }
    return res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Failed to delete note",
    });
  }
};

module.exports = { createNote, getNotes, getNote, updateNote ,deleteNote};
