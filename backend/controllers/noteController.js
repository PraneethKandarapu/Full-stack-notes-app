const Note = require("../models/Note");
const mongoose = require("mongoose");

const createNote = async (req, res, next) => {
  try {
    if (!req.body.title || !req.body.content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }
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
    next(err);
  }
};

const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({
      user: req.user.id,
    });
    return res.status(200).json({
      message: "Notes fetched successfully",
      notes,
    });
  } catch (err) {
    next(err);
  }
};

const getNote = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }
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
    next(err);
  }
};

const updateNote = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }
    if (!req.body.title || !req.body.content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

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
      note,
    });
  } catch (err) {
    next(err);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }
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
    next(err);
  }
};

module.exports = { createNote, getNotes, getNote, updateNote, deleteNote };
