const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title:   { type: String, required: [true, "Title is required"], trim: true, minlength: [2, "Title must be at least 2 characters"] },
    author:  { type: String, required: [true, "Author is required"], trim: true },
    price:   { type: Number, required: [true, "Price is required"], min: [0, "Price cannot be negative"] },
    genre:   { type: String, enum: ["Fiction", "Non-Fiction", "Tech", "Other"], default: "Other" },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
