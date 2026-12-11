# TaskFlow — Proje Tanıtım Dokümanı

**Hazırlayan:** Ömer Erbay
**Eğitim:** Node.js ile Backend Programlama — Bitirme Projesi
**Tarih:** Aralık 2026
**Repo:** https://github.com/omerrbay/taskflow

---

## 1. Projenin Amacı

Bu projede, eğitim boyunca öğrendiğim Node.js ve Express.js bilgilerini gerçek hayatta kullanılabilecek bir sistem üzerinde uygulamayı amaçladım. TaskFlow, tamamen REST API mantığıyla geliştirilmiş bir görev yönetim sistemidir. Proje sayesinde sunucu kurulumu, routing, middleware ve CRUD işlemlerini baştan sona kendim kurgulama fırsatı buldum.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki görevleri ve kimin neyle sorumlu olduğunu takip etmekte zorlanmaktadır. Görevler farklı yerlerde (mesajlarda, notlarda) dağınık durduğu için hangi işin kimde olduğu, ne durumda olduğu ve ne kadar acil olduğu net değildir.

TaskFlow bu sorunu tek bir merkezde çözer: Görevler sisteme kaydedilir, bir çalışana atanır, önceliği belirlenir ve durumu (bekliyor, devam ediyor, tamamlandı) güncellenerek takip edilir. Sistem bir API olduğu için ileride bir web sitesi ya da mobil uygulama bu API'ye bağlanarak kullanılabilir.

## 3. Sistem Özellikleri

- **Görev ekleme:** Başlık, açıklama, öncelik ve sorumlu kişi bilgisiyle yeni görev oluşturulabilir. Görev numarası ve oluşturulma zamanı sistem tarafından otomatik verilir.
- **Görev listeleme:** Sistemdeki tüm görevler görüntülenebilir.
- **Görev detayı:** Numarası verilen tek bir görev görüntülenebilir.
- **Görev güncelleme:** Bir görevin durumu, önceliği veya sorumlusu değiştirilebilir. Sadece gönderilen bilgiler değişir, diğerleri korunur.
- **Görev silme:** Görev sistemden kaldırılabilir.
- **İstek kaydı (Logger):** Sisteme gelen her istek zamanı, metodu ve adresiyle birlikte kayıt altına alınır.
- **Hata yönetimi:** Başlıksız görev eklenmeye çalışıldığında `400`, olmayan bir görev istendiğinde `404` cevabı ve açıklayıcı bir mesaj döner. Hatalı istekler sunucuyu çökertmez.

## 4. Kullanılan Teknolojiler

- **Node.js:** JavaScript'i sunucu tarafında çalıştırmak için kullanılan çalışma ortamı.
- **Express.js:** Sunucuyu kurmak, adresleri (route) tanımlamak ve middleware eklemek için kullanılan framework.
- **Postman:** API'ye istek atarak tüm endpoint'leri test etmek için kullanıldı. Testler bir koleksiyon olarak kaydedildi.
- **Git / GitHub:** Kodun versiyonlarını takip etmek ve projeyi teslim etmek için kullanıldı. Her önemli adımda ayrı bir commit atıldı.

## 5. Sistem Mimarisi

Sunucuya gelen bir istek, sırasıyla şu katmanlardan geçer:

```
İstek ──► express.json() ──► logger ──► taskRoutes ──► Cevap
          (JSON'u okur)     (loglar)    (işlemi yapar)
```

Kod, görevlerine göre klasörlere ayrılmıştır:

| Dosya | Görevi |
|---|---|
| `src/app.js` | Sunucuyu kurar, middleware'leri ve route'ları bağlar |
| `src/routes/taskRoutes.js` | `/tasks` ile ilgili 5 CRUD işlemini barındırır |
| `src/middlewares/logger.js` | Her isteği terminale yazdırır |
| `src/data/tasks.js` | Görev verilerini tutar |

Bu ayrım sayesinde her dosyanın tek bir sorumluluğu vardır. Örneğin yeni bir kaynak (ör. projeler) eklemek gerektiğinde mevcut kod değiştirilmeden yeni bir route dosyası eklenebilir.

## 6. Veri Modeli

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | number | Benzersiz görev numarası (otomatik, silinen numaralar tekrar kullanılmaz) |
| `title` | string | Görev başlığı (zorunlu) |
| `description` | string | Görev açıklaması |
| `status` | string | `pending`, `in-progress`, `completed` |
| `priority` | string | `low`, `medium`, `high` |
| `assignee` | string | Görevin atandığı kişi |
| `createdAt` | string | Oluşturulma zamanı (otomatik) |

## 7. Geliştirme Sürecinde Öğrendiklerim

- **İsimlerin birebir aynı olması gerekiyor.** `tasks` (tüm görevler) yerine `task`, `router` yerine `routes` yazdığımda sunucu `ReferenceError` verdi. JavaScript için tek harf farkı tamamen başka bir değişken demek.
- **Büyük/küçük harf önemli ve bazen hata vermiyor.** `req.originalUrl` yerine `req.originalURL` yazdığımda kod çökmedi, sadece `undefined` yazdırdı. Böyle sessiz hatalar daha zor bulunuyor.
- **404 alınca önce adrese bakmak gerekiyor.** Route tanımında başta `/` veya `:id` eksik olduğunda Express isteği eşleştiremedi.
- **Hata mesajı okumayı öğrendim.** Hata mesajının ilk satırı sorunun ne olduğunu, `app.js:SATIR` kısmı ise nerede olduğunu gösteriyor. Bu sayede hataları çok daha hızlı bulabildim.
- **Kullanıcının hatası sunucuyu çökertmemeli.** Body'siz bir istek ilk başta `500` hatasına yol açtı. `req.body || {}` ve zorunlu alan kontrolüyle bunu düzgün bir `400` cevabına çevirdim.
- **Durum kodlarının anlamı var.** `200` başarılı, `201` oluşturuldu, `400` hatalı istek, `404` bulunamadı. Doğru kodu döndürmek API'yi kullanan kişinin ne olduğunu anlamasını sağlıyor.

## 8. Geliştirilebilecek Yönler

- **Kalıcı veri:** Veriler şu an bellekte tutulduğu için sunucu yeniden başlayınca siliniyor. Bir JSON dosyası veya veritabanı (MongoDB, PostgreSQL) ile kalıcı hale getirilebilir.
- **Filtreleme, arama ve sayfalama:** Görevler durum, öncelik veya kişiye göre filtrelenebilir (ör. `GET /tasks?status=completed`).
- **Validation middleware:** `status` ve `priority` alanlarının sadece izin verilen değerleri alması kontrol edilebilir.
- **Raporlama:** Tamamlanan ve bekleyen görev sayıları gibi özet bilgiler sunan endpoint'ler eklenebilir.
