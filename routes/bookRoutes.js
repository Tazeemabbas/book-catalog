const express = require("express");
const router = express.Router();

const { createBook, getBooks, getBookById, updateBook, deleteBook } = require("../controllers/bookController");
const protect = require("../middleware/authMiddleware");

// get all books (public)
router.get("/", getBooks);

// get one book (public)
router.get("/:id", getBookById);

// create book (protected)
router.post("/", protect, createBook);

// update book (protected)
router.put("/:id", protect, updateBook);

// delete book (protected)
router.delete("/:id", protect, deleteBook);

module.exports = router;