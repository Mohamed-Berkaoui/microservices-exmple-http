const express = require("express");
const connectToDb = require("./utils/connectToDb");
const { createTodo, getTodos } = require("./todo.controllers");

const todoApp = express();
todoApp.use(express.json())
todoApp.post("/", createTodo);
todoApp.get("/", getTodos);


todoApp.listen(3002, function () {
  connectToDb();
  console.log("todo service running on http://localhost:3002");
});
