const express = require('express');
const router = express.Router();
const Book = require('../models/book');

function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  req.flash('error', 'You must be logged in');
  res.redirect('/login');
}

// GET /books - list all books
router.get('/books', ensureAuthenticated, async (req, res) => {
  const books = await Book.find();
  res.render('books/index', { books });
});

// GET /book/new - form
router.get('/book/new', ensureAuthenticated, (req, res) => {
  res.render('books/new');
});

// POST /book - create
router.post('/book', ensureAuthenticated, async (req, res) => {
  try {
    const { title, author, genre, publishedDate, rating, review } = req.body;
    const book = new Book({ title, author, genre, publishedDate, rating, review, createdBy: req.user._id });
    await book.save();
    req.flash('success', 'Book created');
    res.redirect('/books');
  } catch (err) {
    req.flash('error', 'Failed to create book');
    res.redirect('/book/new');
  }
});

// GET /books/:id - show
router.get('/books/:id', ensureAuthenticated, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    req.flash('error', 'Book not found');
    return res.redirect('/books');
  }
  res.render('books/show', { book });
});

// GET /books/:id/edit - edit form (title not editable)
router.get('/books/:id/edit', ensureAuthenticated, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    req.flash('error', 'Book not found');
    return res.redirect('/books');
  }
  res.render('books/edit', { book });
});

// PUT /books/:id - update (do not allow title change)
router.put('/books/:id', ensureAuthenticated, async (req, res) => {
  try {
    const { author, genre, publishedDate, rating, review } = req.body;
    await Book.findByIdAndUpdate(req.params.id, { author, genre, publishedDate, rating, review });
    req.flash('success', 'Book updated');
    res.redirect('/books');
  } catch (err) {
    req.flash('error', 'Update failed');
    res.redirect(`/books/${req.params.id}/edit`);
  }
});

// DELETE /books/:id - delete
router.delete('/books/:id', ensureAuthenticated, async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    req.flash('success', 'Book deleted');
    res.redirect('/books');
  } catch (err) {
    req.flash('error', 'Delete failed');
    res.redirect('/books');
  }
});

module.exports = router;
