const express = require('express');
const router = express.Router();
const {
    addBook,
    getAllBooks,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

// POST /api/books - Add a new book
router.post('/', addBook);

// GET /api/books - Get all books
router.get('/', getAllBooks);

// PUT /api/books/:id - Update a book's details
router.put('/:id', updateBook);

// DELETE /api/books/:id - Delete a book
router.delete('/:id', deleteBook);

module.exports = router;