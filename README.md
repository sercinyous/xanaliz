# X Analytics Panel

X (Twitter) hesapları için basit ve kullanışlı analitik dashboard. Next.js 14 ve X API v2 ile geliştirilmiştir.

## Özellikler

- 🔑 **API Token Yönetimi**: Güvenli token yönetimi (text input ile)
- 📊 **Hesap Analizi**: X hesaplarını ekleyin ve detaylı analiz yapın
- 📈 **Günlük Metrikler**: 
  - Günlük tweet sayıları
  - Günlük beğeni sayıları
  - Günlük görüntülenme sayıları
- 📅 **Raporlama**:
  - Haftalık rapor (son 4 hafta)
  - Aylık rapor (son 3 ay)
- 📊 **Görselleştirme**: Line ve bar chart ile veri analizi
- 🎨 **Modern UI**: Responsive ve kullanıcı dostu arayüz
- ⚡ **Vercel Optimized**: Vercel'e deploy için optimize edilmiş

## Hızlı Başlangıç

### 1. Kurulum

```bash
npm install
```

### 2. Çalıştır

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

### 3. X API Token Ekle

1. Dashboard'da "X API Token Yönetimi" bölümüne gidin
2. Bearer Token'ınızı text alanına yapıştırın
3. "Kaydet" butonuna tıklayın

### 4. Hesap Analizi

1. Analiz etmek istediğiniz X kullanıcı adını girin (örn: `elonmusk`)
2. "Analiz Et" butonuna tıklayın
3. Günlük, haftalık ve aylık raporları görüntüleyin

## Vercel'e Deploy

Detaylı deploy rehberi için [DEPLOY.md](./DEPLOY.md) dosyasına bakın.

## Teknolojiler

- **Next.js 14**: React framework (App Router)
- **TypeScript**: Tip güvenliği
- **Recharts**: Grafik kütüphanesi
- **Lucide React**: İkon kütüphanesi
- **X API v2**: Hesap ve tweet analizi

## Proje Yapısı

```
analytics-panel/
├── app/
│   ├── api/
│   │   └── x-api/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AccountAnalysis.tsx
│   ├── ApiTokenManager.tsx
│   ├── Dashboard.tsx
│   └── Header.tsx
└── package.json
```

## Lisans

MIT