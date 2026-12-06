const express = require("express");
const mongoose = require("mongoose");
const Book = require("../models/Book");
const router = express.Router();

const checkId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id))
    return res.status(400).json({ success: false, message: "Invalid ID" });
  next();
};

// CREATE
router.post("/", async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (err) { next(err); }
});

// READ ALL
router.get("/", async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) { next(err); }
});

// READ ONE
router.get("/:id", checkId, async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.status(200).json({ success: true, data: book });
  } catch (err) { next(err); }
});

// UPDATE
router.put("/:id", checkId, async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.status(200).json({ success: true, data: book });
  } catch (err) { next(err); }
});

// DELETE
router.delete("/:id", checkId, async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.status(200).json({ success: true, message: "Book deleted" });
  } catch (err) { next(err); }
});

module.exports = router;
