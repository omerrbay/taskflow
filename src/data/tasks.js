const tasks = [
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

module.exports = tasks;