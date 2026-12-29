// Load MONGO_URI from the private .env file
require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const { promisify } = require("util");
const controller = require("./personController");
const Person = require("./models/Person");

mongoose.set("strictQuery", true);

const people = [
  { name: "Mary", age: 31, favoriteFoods: ["salad"] },
  { name: "Mary", age: 45, favoriteFoods: ["soup"] },
  { name: "Yasmine", age: 24, favoriteFoods: ["burritos", "pasta"] },
  { name: "Adam", age: 38, favoriteFoods: ["burritos"] },
  { name: "Lina", age: 19, favoriteFoods: ["burritos", "sushi"] },
];

// Runs one step and prints its result.
// promisify lets us wait for a callback function before the next step.
const step = async (title, fn, ...args) => {
  const result = await promisify(fn)(...args);
  console.log("\n" + title);
  console.log(JSON.stringify(result, null, 2));
  return result;
};

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log("Connected to the database");

  // Start with an empty collection, so each run gives the same result
  await Person.deleteMany({});

  const sami = await step("1. Create one person", controller.createAndSavePerson);
  await step("2. Create many people", controller.createManyPeople, people);
  await step("3. Find people named Mary", controller.findPeopleByName, "Mary");
  await step("4. Find one person who likes sushi", controller.findOneByFood, "sushi");
  await step("5. Find by _id", controller.findPersonById, sami._id);
  await step("6. Add hamburger to the favorite foods", controller.findEditThenSave, sami._id);
  await step("7. Set the age of Adam to 20", controller.findAndUpdate, "Adam");
  await step("8. Delete one person by _id", controller.removeById, sami._id);
  await step("9. Delete everyone named Mary", controller.removeManyPeople);
  await step("10. Two burrito fans, sorted, without age", controller.queryChain);
};

run()
  .catch((err) => {
    console.error("Error:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
