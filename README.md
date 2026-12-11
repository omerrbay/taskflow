# TaskFlow API

TaskFlow, bir yazılım ekibinin görevlerini takip etmesi için geliştirilmiş bir **Görev Yönetim Sistemi REST API**'sidir. Görev oluşturma, görevleri çalışanlara atama, durum ve öncelik takibi yapma işlemlerini destekler.

Bu proje, Node.js ile Backend Programlama eğitiminin bitirme projesidir.

## Kullanılan Teknolojiler

- **Node.js** — çalışma ortamı
- **Express.js** — web sunucusu ve routing
- **Postman** — API testleri

## Gereksinimler

Projeyi çalıştırmak için bilgisayarınızda şunlar kurulu olmalıdır:

- [Node.js](https://nodejs.org) (18 veya üzeri)
- npm (Node.js ile birlikte gelir)
- Git

Kurulu olup olmadığını kontrol etmek için:

```bash
node -v
npm -v
```

## Kurulum

**1. Repoyu bilgisayarınıza indirin:**

```bash
git clone https://github.com/omerrbay/taskflow.git
cd taskflow
```

**2. Bağımlılıkları kurun:**

```bash
npm install
```

Bu komut `package.json` dosyasındaki bağımlılıkları (Express) `node_modules` klasörüne kurar.

**3. Sunucuyu başlatın:**

```bash
npm start
```

Geliştirme sırasında, kod her kaydedildiğinde sunucunun otomatik yeniden başlaması için:

```bash
npm run dev
```

**4. Çalıştığını doğrulayın:**

Terminalde şu mesajı görmelisiniz:

```
Sunucu http://localhost:3000 adresinde çalışıyor.
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açtığınızda `{"message":"TaskFlow API çalışıyor."}` cevabı gelir.

## Veri Modeli

Her görev şu alanlardan oluşur:

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | number | Benzersiz görev numarası (sistem otomatik verir) |
| `title` | string | Görev başlığı **(zorunlu)** |
| `description` | string | Görev açıklaması |
| `status` | string | Görev durumu: `pending`, `in-progress`, `completed` (yeni görevler `pending` başlar) |
| `priority` | string | Öncelik: `low`, `medium`, `high` |
| `assignee` | string | Görevin atandığı kişi |
| `createdAt` | string | Oluşturulma zamanı (ISO 8601, sistem otomatik verir) |

> **Not:** Veriler bellekte (bir dizi içinde) tutulur. Sunucu yeniden başlatıldığında veriler başlangıç haline döner.

## Endpoint'ler

| Metot | Adres | Açıklama | Başarılı Cevap |
|---|---|---|---|
| GET | `/tasks` | Tüm görevleri listeler | `200 OK` |
| GET | `/tasks/:id` | Belirli bir görevi getirir | `200 OK` |
| POST | `/tasks` | Yeni görev oluşturur | `201 Created` |
| PUT | `/tasks/:id` | Görevi günceller (sadece gönderilen alanlar değişir) | `200 OK` |
| DELETE | `/tasks/:id` | Görevi siler | `200 OK` |

### Hata Cevapları

| Durum Kodu | Ne Zaman |
|---|---|
| `400 Bad Request` | `POST /tasks` isteğinde `title` alanı gönderilmezse |
| `404 Not Found` | Verilen `id` ile bir görev bulunamazsa |

## Örnek İstekler

### Görev ekleme

**İstek:** `POST /tasks`

```json
{
  "title": "Rapor yaz",
  "description": "Haftalık rapor",
  "priority": "medium",
  "assignee": "ömer"
}
```

**Cevap:** `201 Created`

```json
{
  "id": 3,
  "title": "Rapor yaz",
  "description": "Haftalık rapor",
  "status": "pending",
  "priority": "medium",
  "assignee": "ömer",
  "createdAt": "2026-12-11T14:15:25.148Z"
}
```

### Görev güncelleme

**İstek:** `PUT /tasks/3`

```json
{
  "status": "completed"
}
```

**Cevap:** `200 OK` — görevin güncel hali döner. Gönderilmeyen alanlar değişmez.

### Bulunamayan görev

**İstek:** `GET /tasks/99`

**Cevap:** `404 Not Found`

```json
{
  "message": "Görev bulunamadı."
}
```

## Logger Middleware

Sunucuya gelen her istek, zaman damgası, HTTP metodu ve adresiyle birlikte terminale yazdırılır:

```
[2026-12-11T14:15:25.148Z] POST /tasks
[2026-12-11T14:15:30.512Z] GET /tasks/3
```

## Klasör Yapısı

```
taskflow/
├── src/
│   ├── app.js                  # Sunucu kurulumu ve middleware'ler
│   ├── data/
│   │   └── tasks.js            # Görev verileri (bellekte)
│   ├── middlewares/
│   │   └── logger.js           # İstekleri loglayan middleware
│   └── routes/
│       └── taskRoutes.js       # /tasks endpoint'leri (CRUD)
├── docs/
│   ├── TaskFlow API.postman_collection.json
│   └── screenshots/            # Postman test ekran görüntüleri
├── package.json
└── README.md
```

## Postman ile Test

Tüm istekler hazır bir Postman koleksiyonu olarak `docs/` klasöründe bulunur:

1. Postman'i açın ve sol üstteki **Import** butonuna tıklayın.
2. `docs/TaskFlow API.postman_collection.json` dosyasını seçin.
3. **TaskFlow API** koleksiyonu eklenir. Adres, `baseUrl` değişkeninde (`http://localhost:3000`) tanımlıdır.
4. Sunucu çalışırken istekleri sırasıyla (POST → GET → GET /:id → PUT → DELETE) gönderin.

### Test Ekran Görüntüleri

**1. Görev ekleme — `POST /tasks`**

![Görev ekleme](docs/screenshots/1-post.png)

**2. Görevleri listeleme — `GET /tasks`**

![Görevleri listeleme](docs/screenshots/2-get-all.png)

**3. Görev detayı — `GET /tasks/3`**

![Görev detayı](docs/screenshots/3-get-one.png)

**4. Görev güncelleme — `PUT /tasks/3`**

![Görev güncelleme](docs/screenshots/4-put.png)

**5. Görev silme — `DELETE /tasks/3`**

![Görev silme](docs/screenshots/5-delete.png)
