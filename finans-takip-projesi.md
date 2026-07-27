# Kişisel Finans Takip Uygulaması — Proje Spesifikasyonu (MVP)

## 1. Proje Genel Bakış

**Uygulama Tipi:** Web uygulaması (frontend odaklı, lokal geliştirme)

**Tek Cümlelik Tanım:** Kullanıcının gelir ve giderlerini girip bunları pasta grafik üzerinde kategorilere göre görebildiği, basit ve şık bir kişisel finans takip paneli.

**Bu Aşamanın Kapsamı (ÖNEMLİ):**
- Bu ilk sürüm **sadece dummy (örnek/mock) veriyle** çalışacak.
- Herhangi bir backend, veritabanı veya API bağlantısı **gerekmiyor**.
- Amaç: arayüzün ve veri akışının lokal ortamda nasıl çalıştığını görmek.
- İleride bir MCP entegrasyonu eklenecek — bu doküman o zaman güncellenecek/genişletilecek. Şimdilik MCP'ye bağımlı olmadan çalışan, bağımsız bir frontend uygulaması olarak inşa edilmeli.

---

## 2. Temel Özellikler

### 2.1 Gelir/Gider Girişi
- Kullanıcı yeni bir işlem (transaction) ekleyebilmeli:
  - Tür: Gelir / Gider (income / expense)
  - Tutar
  - Kategori (aşağıya bakınız)
  - Açıklama / not (opsiyonel)
  - Tarih
- Form basit ve hızlı doldurulabilir olmalı (modal veya yan panel şeklinde açılabilir)

### 2.2 Kategoriler
Pasta grafiğin anlamlı olması için işlemler kategorilere ayrılacak. Önerilen başlangıç kategorileri:

**Gider kategorileri:** Yemek, Ulaşım, Kira/Fatura, Eğlence, Sağlık, Alışveriş, Diğer
**Gelir kategorileri:** Maaş, Ek Gelir, Yatırım Geliri, Diğer

Her kategori için ayırt edici bir renk atanmalı (pasta grafikte tutarlı görünmesi için).

### 2.3 İşlem Listesi
- Girilen tüm gelir/giderlerin listelendiği bir tablo/liste görünümü
- Her satırda: tarih, kategori, açıklama, tutar (gelir yeşil, gider kırmızı gibi renk kodlamasıyla ayırt edilebilir)
- Silme/düzenleme aksiyonları (state üzerinde, dummy data ile çalıştığı için kalıcı olması gerekmiyor)
- Filtreleme (opsiyonel ama iyi olur): tür bazlı (gelir/gider) veya kategori bazlı filtre

### 2.4 Pasta Grafik (Pie Chart) Görselleştirme
- Girilen giderlerin kategori bazlı dağılımını gösteren pasta grafik
- Girilen gelirlerin kategori bazlı dağılımını gösteren ayrı bir pasta grafik (veya sekme ile geçiş yapılabilir: Gelir Dağılımı / Gider Dağılımı)
- Grafik üzerinde hover ile tutar ve yüzde bilgisi gösterilmeli
- Grafik altında/yanında renkli bir legend (açıklama) listesi olmalı

### 2.5 Özet Panel (Dashboard Üstü)
- Toplam Gelir
- Toplam Gider
- Net Bakiye (Gelir - Gider)
- Bu üç bilgi sayfanın en üstünde kart (card) şeklinde öne çıkarılmalı

---

## 3. Dummy Data Yapısı (Örnek)

Uygulama başlangıçta aşağıdaki gibi örnek veriyle dolu gelmeli, böylece arayüz boş görünmemeli:

```javascript
const dummyTransactions = [
  { id: 1, type: "income", category: "Maaş", amount: 25000, description: "Aylık maaş", date: "2026-07-01" },
  { id: 2, type: "expense", category: "Kira/Fatura", amount: 8000, description: "Ev kirası", date: "2026-07-02" },
  { id: 3, type: "expense", category: "Yemek", amount: 1500, description: "Market alışverişi", date: "2026-07-05" },
  { id: 4, type: "expense", category: "Ulaşım", amount: 600, description: "Yakıt", date: "2026-07-06" },
  { id: 5, type: "income", category: "Ek Gelir", amount: 2000, description: "Freelance iş", date: "2026-07-10" },
  { id: 6, type: "expense", category: "Eğlence", amount: 750, description: "Sinema ve yemek", date: "2026-07-12" },
  { id: 7, type: "expense", category: "Sağlık", amount: 400, description: "Eczane", date: "2026-07-15" },
  { id: 8, type: "expense", category: "Alışveriş", amount: 1200, description: "Kıyafet", date: "2026-07-18" }
];
```

Veri yapısı, ileride bir backend'e bağlanıldığında kolayca API response'una dönüştürülebilecek şekilde tasarlanmalı (düz JSON array, her obje bağımsız bir işlem).

---

## 4. Teknik Yaklaşım

**Frontend Framework:** React (fonksiyonel component + hooks yapısı)

**State Yönetimi:** Bu aşamada basit `useState` / `useReducer` yeterli — Redux gibi ağır bir state yönetim kütüphanesine gerek yok (uygulama küçük ölçekli).

**Grafik Kütüphanesi:** Recharts veya Chart.js (pasta grafik için ikisi de uygun; Recharts React ile daha native entegre olur)

**Styling:** Tailwind CSS (hızlı, tutarlı ve modern görünüm için)

**Veri Kaynağı:** Yukarıdaki dummy data, component içinde veya ayrı bir `data.js` dosyasında tutulacak. Gerçek backend bağlantısı bu fazda yok.

**Backend / Veritabanı:** Yok (bu MVP fazında kasıtlı olarak dahil edilmiyor)

---

## 5. Arayüz / Tasarım Yönergeleri

- **Kalite önceliklidir.** Şablon/varsayılan görünümden kaçınılmalı, özgün ve modern bir tasarım dili kullanılmalı.
- Renk paleti ve genel görsel kimlik **tamamen tasarımcının (Claude Code'un) inisiyatifine bırakılmıştır.** Ancak öneriler:
  - Finans uygulamalarında güven veren, sakin tonlar (koyu lacivert, yeşil tonları) tercih edilebilir
  - Gelir/gider ayrımı için net bir renk kodlaması olmalı (örn. gelir = yeşil tonu, gider = kırmızı/turuncu tonu)
  - Kategori renkleri birbirinden net ayırt edilebilir ama bütün palet ile uyumlu olmalı
- **Layout önerisi:**
  - Üstte özet kartları (Toplam Gelir / Toplam Gider / Net Bakiye)
  - Ortada/yanda pasta grafik(ler)
  - Altta veya yan panelde işlem listesi + yeni işlem ekleme butonu
- Responsive (mobil uyumlu) olması beklenir, ancak bu fazda masaüstü deneyimi önceliklidir
- Boş durumlar (empty state), yükleniyor durumları gibi detaylar için gerçekçi/kaliteli mikro-etkileşimler eklenebilir (örn. yeni işlem eklendiğinde hafif animasyon)

---

## 6. Bu Fazda YAPILMAYACAKLAR (Kapsam Dışı)

Kapsamın net kalması için aşağıdakiler bu ilk MVP'ye dahil değildir:
- Kullanıcı girişi / kimlik doğrulama
- Gerçek veritabanı bağlantısı
- Bulut senkronizasyonu
- MCP entegrasyonu (ileride ayrı bir aşamada eklenecek)
- Çoklu kullanıcı desteği
- Bütçe hedefleri / uyarı sistemleri (ileride değerlendirilebilir)

---

## 7. Sonraki Adımlar (Bilgi Amaçlı — Şimdi Yapılmayacak)

Bu bölüm sadece bağlam içindir, mevcut geliştirme kapsamına dahil değildir:
- Kullanıcı bir MCP sağlayacak ve bu MCP ile uygulamanın veri katmanı genişletilecek
- MCP entegrasyonu geldiğinde bu doküman güncellenip yeni bir "Faz 2" bölümü eklenecek

---

## 8. Başarı Kriteri (Bu Faz İçin)

Bu MVP şu şekilde çalıştığında başarılı sayılır:
- Uygulama lokalde çalıştırıldığında dummy data ile dolu bir panel görüntülenir
- Kullanıcı yeni bir gelir/gider ekleyebilir ve bu anında listeye ve pasta grafiğe yansır
- Arayüz görsel olarak kaliteli, tutarlı ve profesyonel hissettirir
- Kod, ileride bir backend/MCP'ye bağlanmaya uygun, temiz ve modüler bir yapıya sahiptir
