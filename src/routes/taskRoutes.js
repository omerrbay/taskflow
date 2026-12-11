const express = require('express');
const tasks = require('../data/tasks');

const router = express.Router();

let nextId = tasks.length + 1;

router.get('/', (req, res) => {
    res.json(tasks);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);

    if(!task){
        return res.status(404).json({message: "Görev bulunamadı."});
    }

    res.json(task);
});

router.post('/', (req, res) => {
    const {title, description, priority, assignee} = req.body || {};

    if(!title){
        return res.status(400).json({
            message: "title alanı zorunludur."
        });
    }

    const newTask = {
        id: nextId++,
        title,
        description,
        status: "pending",
        priority,
        assignee,
        createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);

    if(!task){
        return res.status(404).json({message: "Görev bulunamadı."});
    }

    const {title, description, status, priority, assignee} = req.body || {};

    if(title !== undefined) task.title = title;
    if(description !== undefined) task.description = description;
    if(status !== undefined) task.status = status;
    if(priority !== undefined) task.priority = priority;
    if(assignee !== undefined) task.assignee = assignee;

    res.json(task);
});

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);

    if(index === -1){
        return res.status(404).json({message: "Görev Bulunamadı."});
    }

    const deletedTask = tasks.splice(index, 1)[0];

    res.json({message: "Görev silindi.", task: deletedTask});
});

module.exports = router;