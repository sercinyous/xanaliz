# Deployment Rehberi

## GitHub'a Yükleme

### Adım 1: Git Repository Başlat

```bash
cd /Users/sercankilic/analytics-panel
git init
```

### Adım 2: Dosyaları Ekle

```bash
git add .
git status  # Kontrol et - app klasörü görünmeli
```

### Adım 3: Commit

```bash
git commit -m "Initial commit: X Analytics Panel"
```

### Adım 4: GitHub'da Repository Oluştur

1. https://github.com adresine git
2. Sağ üstteki "+" → "New repository"
3. Repository adı: `analytics-panel`
4. **"Initialize with README" seçme!** (zaten var)
5. "Create repository" tıkla

### Adım 5: Push

```bash
# KULLANICI_ADIN yerine kendi GitHub kullanıcı adını yaz
git remote add origin https://github.com/KULLANICI_ADIN/analytics-panel.git
git branch -M main
git push -u origin main
```

## Vercel'e Deploy

### 1. GitHub Repository'yi Bağla

1. https://vercel.com → "New Project"
2. GitHub repository'yi seç
3. "Import" tıkla

### 2. Environment Variables Ekle

Vercel Dashboard → Project → Settings → Environment Variables:

```
AUTH_SECRET=your_generated_secret_here
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
ALLOWED_EMAILS=sercinyous@gmail.com
X_API_BEARER_TOKEN=your_bearer_token_here (opsiyonel)
```

### 3. Deploy

"Deploy" butonuna tıkla. Birkaç dakika içinde projen canlı olacak!

## Sorun Giderme

### "Something went really wrong" Hatası

GitHub web interface yerine **Git CLI** kullan:

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

### App Klasörü Yüklenmedi

```bash
# App klasörünü özellikle ekle
git add app/
git add app/**/*
git status
git commit -m "Add app directory"
git push
```

### Dosyalar Görünmüyor

```bash
# Tüm dosyaları kontrol et
git status
git ls-files | grep app
```