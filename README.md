# Checkpoint: Mongoose & NodeJS VS MongoDB

CRUD operations on a `Person` model with Mongoose.

- `models/Person.js`: the schema and the model
- `personController.js`: one commented function for each instruction
- `index.js`: connects to the database and runs every function in order

## Run

1. `npm install`
2. Copy `.env.example` to `.env` and add your MongoDB URI.
3. `npm start`

**Warning:** `index.js` empties the `people` collection first, so use a test database.

## Why Mongoose 6?

The checkpoint asks for callbacks and `Model.remove()`. Both were removed in Mongoose 7, so this project uses version 6.
