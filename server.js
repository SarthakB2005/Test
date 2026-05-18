const express = require('express');

const app = express();

app.use(express.json());

let todos = [];

// Home route
app.get('/', (req, res) => {
    res.json({
        message: "Welcome to Todo API"
    });
});

// GET all todos
app.get('/todos', (req, res) => {

    res.status(200).json(todos);

});

// POST todo
app.post('/todos', (req, res) => {

    const todo = req.body;

    todos.push(todo);

    res.status(201).json({
        message: "Todo added",
        data: todo
    });

});

// Start server
app.listen(3000, () => {
    console.log("Server started on port 3000");
});