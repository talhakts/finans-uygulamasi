# 📋 PROJE KURALLARI — Kişisel Finans Takip Uygulaması

Bu dosya; projeye katkı sağlanırken, commit atılırken ve GitHub'a push yapılırken
uyulması gereken tüm kuralları tanımlar. Hook scriptleri bu kurallara göre çalışır.

---

## 🏗️ 1. PROJE YAPISI KURALLARI

### 1.1 Dizin ve Dosya Kuralları
- `src/components/` — Tüm React bileşenleri burada. Alt klasörler: `ui/` (shadcn/21st bileşenler)
- `src/data/` — Dummy veri ve sabit listeler
- `src/lib/` — Yardımcı fonksiyonlar (utils, helpers)
- `src/hooks/` — Custom React hook'ları (varsa)
- `Hooks/` — Git hook scriptleri (bu dizin)
- `dist/` — Build çıktısı, asla commit edilmez

### 1.2 Yasaklı Dosyalar (Commit Edilemez)
- `node_modules/` — Kesinlikle commit edilemez
- `dist/` — Build çıktısı commit edilemez
- `.env` — Ortam değişkenleri commit edilemez
- `*.log` — Log dosyaları commit edilemez
- `*.local` — Lokal konfigürasyon dosyaları commit edilemez

### 1.3 Zorunlu Dosyalar
- `.gitignore` — Her zaman güncel olmalı
- `package.json` — Bağımlılıklar kilitli olmalı
- `package-lock.json` — Versiyon kilidi, her zaman commit edilmeli
- `README.md` — Projeyi açıklayan doküman olmalı

---

## 💻 2. KOD KALİTE KURALLARI

### 2.1 JavaScript / React
- **Fonksiyonel component** kullanılır, class component yasaktır
- Her component `export function ComponentName` formatında export edilir
- `useState`, `useReducer` ile state yönetimi yapılır (Redux bu projede yasak)
- Prop'lar component imzasında destructure edilir: `function Card({ title, amount })`
- `console.log` production kodunda bırakılmaz (pre-commit engeller)
- Kullanılmayan import'lar temizlenir

### 2.2 Dosya İsimlendirme
- Component dosyaları: `PascalCase.jsx` → `TransactionList.jsx`
- Utility dosyaları: `camelCase.js` → `utils.js`, `dummyData.js`
- Hook dosyaları: `useHookName.js` → `useTransactions.js`

### 2.3 Import Sırası (Öncelik Sırası)
1. React ve React ekosistemi
2. Üçüncü taraf kütüphaneler (recharts, framer-motion, lucide-react)
3. Shadcn/ui bileşenleri (`@/components/ui/...`)
4. Lokal bileşenler (`./` ile başlayan)
5. Lokal veriler ve yardımcılar

---

## 🎨 3. TASARIM VE STYLING KURALLARI

### 3.1 Tailwind CSS
- Yalnızca Tailwind utility class'ları kullanılır
- Inline style yasaktır (istisnalar: renk değişkenleri/dynamic prop değerleri)
- Responsive class'lar: mobil-önce (mobile-first) yaklaşımla `sm:`, `md:`, `lg:`
- Dark mode class'ları şimdilik eklenmez

### 3.2 Renk Kodlaması
- Gelir: `text-emerald-500`, `bg-emerald-50`, `text-emerald-600`
- Gider: `text-rose-500`, `bg-rose-50`, `text-rose-600`
- Nötr/Bakiye: `text-blue-500` (pozitif), `text-amber-500` (negatif)
- Arka plan: `bg-white/80`, `backdrop-blur-md`

### 3.3 Bileşen Estetik Standartları
- Kartlar: `rounded-2xl`, `shadow-sm`, `border border-slate-200/60`
- Hover efektleri: `hover:-translate-y-1`, `hover:shadow-md`, `transition-all duration-300`
- Framer Motion animasyonları: `initial`, `animate`, `transition` prop'ları ile

---

## 🔒 4. GİT VE GITHUB KURALLARI

### 4.1 Commit Mesajları
Commit mesajları şu formatta yazılır:
```
<type>(<scope>): <kısa açıklama>

[isteğe bağlı detay]
```

**Type değerleri:**
- `feat` — Yeni özellik
- `fix` — Hata düzeltmesi
- `style` — Sadece görünüm/stilistik değişiklik
- `refactor` — Davranışı değiştirmeyen kod düzenlemesi
- `docs` — Dokümantasyon değişikliği
- `chore` — Yapılandırma, bağımlılık güncellemesi

**Örnekler:**
```
feat(transactions): işlem silme butonu hover animasyonu eklendi
fix(chart): boş veri durumunda pasta grafik crash hatası düzeltildi
docs(readme): kurulum adımları güncellendi
chore(deps): recharts v3.10.1 sürümüne yükseltildi
```

### 4.2 Branch Kuralları
- `main` — Üretim dalı, direkt push yasak (PR zorunlu)
- `develop` — Aktif geliştirme dalı
- `feature/<özellik-adı>` — Yeni özellikler
- `fix/<hata-adı>` — Hata düzeltmeleri
- `hotfix/<konu>` — Acil düzeltmeler

### 4.3 Push Öncesi Zorunlu Kontroller
Aşağıdaki kontroller başarılı olmadan push yapılamaz:
1. ✅ `npm run build` — Proje hatasız derlenebilmeli
2. ✅ `npm run lint` — Linter hata vermemeli
3. ✅ Yasaklı dosyalar commit edilmemiş olmalı
4. ✅ `node_modules/` staging'de olmamalı
5. ✅ `.env` dosyası staging'de olmamalı
6. ✅ Commit mesajı formatı doğru olmalı
7. ✅ `console.log` debug ifadeleri bulunmamalı (uyarı)

---

## 📦 5. BAĞIMLILIK KURALLARI

### 5.1 Paket Yönetimi
- Tüm bağımlılıklar `npm` ile yönetilir (`yarn` veya `pnpm` karıştırılmaz)
- `package-lock.json` her zaman commit'e dahil edilir
- Yeni paket eklenirken: `npm install <paket>` (production) veya `npm install -D <paket>` (dev)

### 5.2 Bu Projede Onaylı Bağımlılıklar
**Production:**
- `react`, `react-dom` — Çekirdek framework
- `recharts` — Pasta grafik görselleştirme
- `framer-motion` — Animasyonlar
- `lucide-react` — İkon kütüphanesi
- `tailwind-merge`, `clsx` — Tailwind class yardımcıları
- `class-variance-authority` — Bileşen variant yönetimi

**DevDependencies:**
- `vite`, `@vitejs/plugin-react` — Build aracı
- `tailwindcss`, `@tailwindcss/vite` — CSS framework
- `oxlint` — Linter

### 5.3 Yasak Paketler
- `redux`, `@reduxjs/toolkit` — Bu projede kullanılmaz
- `axios` — Henüz backend yok; gerekirse sonraki fazda değerlendirilir
- `moment` — `date-fns` veya native Date API kullanılır

---

## 🚀 6. DEPLOYMENT KURALLARI

### 6.1 Build Çıktısı
- `npm run build` başarılı olmalı
- `dist/` dizini `.gitignore`'da olmalı
- Build boyutu 500 kB üstüyse optimizasyon değerlendirilmeli (uyarı verilir)

### 6.2 Ortam Değişkenleri
- `.env.example` dosyası tutulur ve commit edilir (değerler boş)
- `.env.local`, `.env` dosyaları asla commit edilmez
- 21st.dev API anahtarı: `TWENTYFIRST_TOKEN` env variable olarak saklanır

---

## ⚠️ 7. UYUMLULUK NOTLARI

### 7.1 Bilinen Uyumluluk Gereksinimleri
- **Tailwind CSS v4** kullanılıyor — v3 syntax'ı (`tailwind.config.js`) geçersiz
- **Vite v8** ile ESM modül sistemi aktif — `require()` kullanılamaz
- **React 19** — Eski `ReactDOM.render()` API'si kaldırıldı, `createRoot()` kullanılır
- **Shadcn/ui v4** — `@/` alias'ı ile import edilir, `components.json` yapılandırması zorunlu
- **`@tailwindcss/vite` plugin** — `postcss.config.js` yerine bu plugin kullanılır

### 7.2 Node.js Versiyon Gereksinimleri
- Minimum: Node.js v18+
- Önerilen: Node.js v20 LTS veya v22

---

*Bu dosya, projeye katkı sağlayan herkese yol gösterici niteliktedir.
Hook scriptleri bu kurallara dayanarak otomatik kontroller yapar.*
