const express = require('express');
const logger = require("./middlewares/logger");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

let tasks = [
    {
        id: 1,
        title: "Login sayfası yap",
        description: "kullanıcı giriş formu hazırlanacak",
        status: "pending",
        priority: "high",
        assignee: "ömer",
        createdAt: new Date().toISOString(), 
    },
    {
        id: 2,
        title: "taskflow projesine başla",
        description: "app.js dosyasını oluştur",
        status: "pending",
        priority: "low",
        assignee: "erbay",
        createdAt: new Date().toISOString(),
    }
];

app.get('/', (req, res) => {
    res.json({message: "TaskFlow API çalışıyor."});
}); 

app.get('/tasks', (req, res) => {
    res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);

    if(!task){
        return res.status(404).json({message: "Görev bulunamadı."});
    }

    res.json(task);
});

app.post('/tasks', (req, res) => {
    const {title, description, priority, assignee} = req.body || {};

    if(!title){
        return res.status(400).json({
            message: "title alanı zorunludur."
        });
    }

    const newTask = {
        id: tasks.length > 0 ? tasks[tasks.length -1].id + 1 : 1,
        title,
        description,
        status: "pending",
        priority,
        assignee,
        createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
})

app.put('/tasks/:id', (req, res) => {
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

app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);

    if(index === -1){
        return res.status(404).json({message: "Görev Bulunamadı"});
    }

    const deletedTask = tasks.splice(index, 1)[0];

    res.json({message: "Görev silindi.", task: deletedTask});
});

app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});