const Person = require("./models/Person");

// Every function receives done(err, data), the Node callback convention:
// the error comes first (null if everything worked), then the result.

// 1. Create and save one record
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Sami",
    age: 27,
    favoriteFoods: ["couscous", "pizza"],
  });
  person.save((err, data) => done(err, data));
};

// 2. Create many records with Model.create()
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => done(err, people));
};

// 3. Find all the people with a given name (returns an array)
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, people) => done(err, people));
};

// 4. Find one person with a given food in favoriteFoods.
// Mongo looks for the value inside the array by itself.
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => done(err, person));
};

// 5. Find the only person with a given _id
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, person) => done(err, person));
};

// 6. Classic update: find, edit, then save
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    if (!person) return done(new Error("Person not found"));

    // favoriteFoods is typed [String], so markModified() is not needed
    person.favoriteFoods.push("hamburger");
    person.save((saveErr, updatedPerson) => done(saveErr, updatedPerson));
  });
};

// 7. New update: find by name and set the age to 20.
// { new: true } returns the updated document instead of the old one.
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, person) => done(err, person)
  );
};

// 8. Delete one person by _id (returns the deleted document)
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, person) => done(err, person));
};

// 9. Delete all the people named "Mary".
// The result is not the documents, but the number of deleted ones.
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => done(err, result));
};

// 10. Chain helpers: people who like burritos, sorted by name,
// two results maximum, without their age
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 }) // 1 = A to Z
    .limit(2)
    .select({ age: 0 }) // 0 = hide this field
    .exec((err, data) => done(err, data));
};

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};
