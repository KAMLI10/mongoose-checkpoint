const mongoose = require("mongoose");

// Person prototype: name is required, favoriteFoods is an array of strings
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

module.exports = mongoose.model("Person", personSchema);
