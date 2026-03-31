import express from 'express';
import { createBook, getBook, deleteBook, updateBook } from '../controller/bookcontroller.js';

const router = express.Router();

router.get('/', getBook);
router.post('/addBook', createBook);
router.delete('/:id', deleteBook);
router.put("/:id", updateBook); 

export default router;