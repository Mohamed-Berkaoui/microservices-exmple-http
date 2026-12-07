const Todo = require("./todo.model");

 async function createTodo (req, res) {
  try {
    //check the user using the id
    const { task } = req.body;  


    const newTodo = await Todo.insertOne({ task, userId: req.headers.user });
    res.status(201).json({ status: "Success", data: newTodo });
  } catch (error) {
    res.json({ status: "Error", message: error.message });
  }
}

async function getTodos(req, res) {
  const todos = await Todo.find({ userId: req.headers.user });
  res.status(200).json({ status: "Success", data: todos });
}

module.exports={getTodos,createTodo}