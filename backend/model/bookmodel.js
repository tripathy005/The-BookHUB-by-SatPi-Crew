import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
  name: String,
  title: String,
  category: {
    type: String,
    enum: ["Free", "Historical", "Poetry", "Motivational", "Manga", "Other"],
  },
  image: String,
  pdf_file: String,
});
const Book = mongoose.model("Book", bookSchema);

export default Book;
