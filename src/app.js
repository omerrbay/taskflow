const express = require('express');
const app = express();
const PORT = 3000;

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

app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});