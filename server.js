const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Our temporary "database"
let todos = [
    { id: 1, task: 'Learn Node.js basics', completed: true },
    { id: 2, task: 'Build a backend API', completed: false }
];

// 1. READ ALL (Get all to-dos)
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

// 2. CREATE (Add a new to-do)
app.post('/api/todos', (req, res) => {
    const newTodo = {
        id: todos.length + 1,
        task: req.body.task,
        completed: false
    };
    todos.push(newTodo);
    res.status(201).json(newTodo); // 201 means "Created successfully"
});

// 3. UPDATE (Toggle completed status)
app.put('/api/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    const todo = todos.find(t => t.id === todoId);
    
    if (todo) {
        todo.completed = !todo.completed; // Flip the status
        res.json(todo);
    } else {
        res.status(404).json({ message: "To-do item not found" });
    }
});

// 4. DELETE (Remove a to-do)
app.delete('/api/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== todoId);
    res.json({ message: "To-do item deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`To-Do Server running on http://localhost:${PORT}`);
});