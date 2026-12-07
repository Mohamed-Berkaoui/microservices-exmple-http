const express = require("express");
const connectToDb = require("./utils/connectToDb");
const { register, login, getUserById } = require("./user.controllers");

const userApp = express();
userApp.use(express.json())
userApp.post("/register", register);
userApp.post("/login", login);
userApp.get("/:id", getUserById);

userApp.listen(3001, function () {
  connectToDb();
  console.log("user service running on http://localhost:3001");
});
