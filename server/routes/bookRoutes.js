const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const {
    addBook,
    getBooks,
    deleteBook,
    updateBook
} = require("../controllers/bookController");

router.post("/", auth, addBook);
router.get("/", auth, getBooks);
router.delete("/:id", auth, deleteBook);
router.put("/:id", auth, updateBook);

module.exports = router;