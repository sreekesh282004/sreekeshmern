const Book = require('../models/Book');

// POST /api/books - add a new book
async function addBook(req, res) {
    try {
        const { title, author, genre, price, stock, publishedYear } = req.body;

        // Basic validation
        if (!title || !author || !genre || price == null) {
            return res.status(400).json({ message: 'title, author, genre and price are required' });
        }

        const book = new Book({ title, author, genre, price, stock, publishedYear });
        const saved = await book.save();
        return res.status(201).json(saved);
    } catch (error) {
        console.error('addBook error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}

// GET /api/books - get all books (supports optional ?author= & ?genre= filters)
async function getAllBooks(req, res) {
    try {
        const { author, genre } = req.query;
        const filter = {};
        if (author) filter.author = new RegExp(author, 'i');
        if (genre) filter.genre = new RegExp(genre, 'i');

        const books = await Book.find(filter).sort({ createdAt: -1 });
        return res.json(books);
    } catch (error) {
        console.error('getAllBooks error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}

// PUT /api/books/:id - update a book
async function updateBook(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updated = await Book.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ message: 'Book not found' });
        return res.json(updated);
    } catch (error) {
        console.error('updateBook error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}

// DELETE /api/books/:id - delete a book
async function deleteBook(req, res) {
    try {
        const { id } = req.params;
        const deleted = await Book.findByIdAndDelete(id);
        if (!deleted) return res.status(404).json({ message: 'Book not found' });
        return res.json({ message: 'Book deleted' });
    } catch (error) {
        console.error('deleteBook error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    addBook,
    getAllBooks,
    updateBook,
    deleteBook
};