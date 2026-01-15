/*
Antonio De la Merced
01/12/2025
CS234W
Homework 1
apiBooks

*/

const express = require("express");
const router = express.Router();
const Book = require("../models/book");

router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/:theGenre", async (req, res) => {
  try {
    const genre = req.params.theGenre;
    const books = await Book.find(
      { genre: genre },{ title: 1, aveStars: 1, _id: 0 } );
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const newBook = new Book(req.body);
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete("/", async (req, res) => {
  try {
    const { id } = req.query;
    await Book.findByIdAndDelete(id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.body._id,
    req.body,{ new: true } );

    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
