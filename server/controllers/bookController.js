const Book = require("../models/Book");

exports.addBook = async (req, res) => {
    try {
        console.log("USER:", req.user); // DEBUG

        const book = new Book({
            ...req.body,
            createdBy: req.user.id
        });

        await book.save();
        res.json(book);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};

exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.deleteBook = async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateBook = async (req, res) => {
    try {
        const updated = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json(err);
    }
};