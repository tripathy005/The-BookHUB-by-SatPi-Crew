
//adding books to db
export const createBook = async (req, res) => {
    console.log("Request Body:", req.body);

    try {
        const { name, title, category, image, pdf_file } = req.body;

        if (!name || !title || !category || !image || !pdf_file) {
            return res.status(400).json({ message: 'All fields are required, including PDF file' });
        }

        const newBook = new Book({
            name,
            title,
            category,
            image,  // Cloudinary image URL
            pdf_file // Cloudinary PDF file URL
        });

        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        console.error("Error during book creation:", error);
        res.status(500).json({ message: error.message });
    }
};



// get all books

import Book from "../model/bookmodel.js";

export const getBook = async(req,res) => {
    try {
        const book =await Book.find()
        res.status(200).json(book);
    } catch (error) {
        console.error("ERROR",error);
        res.status(500).json({ message: error.message });
    }
};

//dilate books from db
export const deleteBook = async (req, res) => {
    const { id } = req.params;  // Extract the book ID from the URL params
    try {
        const book = await Book.findByIdAndDelete(id);
        
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        console.error("Error during book deletion:", error);
        res.status(500).json({ message: error.message });
    }
};

// Update book by ID
export const updateBook = async (req, res) => {
    const { id } = req.params;
    const { name, title, category } = req.body;
  
    try {
      const updatedBook = await Book.findByIdAndUpdate(
        id,
        { name, title, category },
        { new: true, runValidators: true }
      );
  
      if (!updatedBook) {
        return res.status(404).json({ message: "Book not found" });
      }
  
      res.status(200).json(updatedBook);
    } catch (error) {
      console.error("Error updating book:", error);
      res.status(500).json({ message: error.message });
    }
  };
  