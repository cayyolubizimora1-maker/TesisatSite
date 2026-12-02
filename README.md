# Bizim Ora Tesisat – Çayyolu

Tek sayfalık tanıtım sitesi. Sadece HTML, CSS ve biraz JavaScript kullanır; kurulum gerekmez.

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfanın içeriği (metinler, hizmetler, iletişim) |
| `style.css` | Görünüm (renkler, yazı tipleri, telefon uyumu) |
| `script.js` | Menü, fotoğraf geçişi, damlayan düğmeler ve kaydırma animasyonları |
| `js/` | Animasyon kütüphanesi GSAP (dokunmayın) |
| `images/` | Fotoğraflar |

## Sık yapılacak değişiklikler

- **Metin değiştirmek:** `index.html` dosyasında yazıyı bulun ve değiştirin.
- **Yeni iş fotoğrafı:** Fotoğrafı `images` klasörüne koyun, `index.html` içindeki "İŞLERİMİZ" bölümünde bir `<figure>` bloğunu kopyalayıp dosya adını değiştirin.
- **Google puanı ve yorum sayısı:** `index.html` içinde "4,9" ve "87" geçen yerler.
- **Renkler:** `style.css` dosyasının en üstündeki `:root` bloğu.

## Animasyonlar

Animasyonlar GSAP ile yapılıyor ve `script.js` içinde Türkçe açıklamalarla duruyor. Telefonunda ya da bilgisayarında "hareketi azalt" ayarı açık olan ziyaretçilere animasyon gösterilmez.
