# Vercel Deployment Kontrol Listesi

## ✅ Son Kontroller

### 1. Dosya Yapısı
- [x] `app/` klasörü mevcut
- [x] `components/` klasörü mevcut
- [x] `auth.ts` mevcut
- [x] `middleware.ts` mevcut
- [x] `package.json` mevcut
- [x] `next.config.js` mevcut
- [x] `vercel.json` mevcut

### 2. Environment Variables (Vercel'de Ayarlanacak)

Vercel Dashboard → Project → Settings → Environment Variables:

```
✅ AUTH_SECRET
   - Değer: openssl rand -base64 32 ile oluşturulan secret
   - Örnek: aBc123XyZ456...

✅ GOOGLE_CLIENT_ID
   - Google Cloud Console'dan alınan Client ID
   - Format: xxxxxx.apps.googleusercontent.com

✅ GOOGLE_CLIENT_SECRET
   - Google Cloud Console'dan alınan Client Secret
   - Format: GOCSPX-xxxxx

✅ ALLOWED_EMAILS
   - Değer: sercinyous@gmail.com
   - Sadece bu email giriş yapabilir

⚠️ X_API_BEARER_TOKEN (Opsiyonel)
   - X API Bearer Token
   - Uygulama içinde de eklenebilir
```

### 3. Google OAuth Yapılandırması

Google Cloud Console'da kontrol edin:

- [ ] OAuth Consent Screen yapılandırıldı
- [ ] OAuth 2.0 Client ID oluşturuldu
- [ ] Authorized redirect URIs eklendi:
  ```
  https://your-project.vercel.app/api/auth/callback/google
  ```
- [ ] Authorized JavaScript origins eklendi:
  ```
  https://your-project.vercel.app
  ```

### 4. Build Ayarları

Vercel otomatik algılar:
- Framework: Next.js ✅
- Build Command: `npm run build` ✅
- Output Directory: `.next` ✅
- Install Command: `npm install` ✅

### 5. API Routes Kontrolü

- [x] `/app/api/auth/[...nextauth]/route.ts` mevcut
- [x] `/app/api/x-api/route.ts` mevcut
- [x] `auth.ts` mevcut
- [x] `middleware.ts` mevcut

### 6. Önemli Dosyalar

- [x] `.gitignore` - Sistem dosyaları ignore ediliyor
- [x] `.env.example` - Environment variable örneği
- [x] `.env.local.example` - Local environment örneği
- [x] `vercel.json` - Vercel yapılandırması

## 🚀 Deployment Adımları

### 1. GitHub'a Push

```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### 2. Vercel'de Import

1. https://vercel.com → "New Project"
2. GitHub repository'yi seç
3. "Import" tıkla

### 3. Environment Variables Ekle

Vercel otomatik deploy başlamadan önce:

1. "Environment Variables" sekmesine git
2. Şu değişkenleri ekle:
   - `AUTH_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `ALLOWED_EMAILS=sercinyous@gmail.com`
   - `X_API_BEARER_TOKEN` (opsiyonel)

### 4. Deploy

"Deploy" butonuna tıkla. Build 2-3 dakika sürebilir.

## 🔍 Deployment Sonrası Kontroller

### 1. Build Başarılı mı?

Vercel Dashboard → Deployments → Build logs kontrol et

### 2. Uygulama Çalışıyor mu?

- Ana sayfa açılıyor mu?
- Login sayfası görünüyor mu?
- Google OAuth çalışıyor mu?

### 3. Hata Varsa

Vercel Dashboard → Functions → Logs kontrol et

## ⚠️ Yaygın Sorunlar

### "AUTH_SECRET is missing"

- Environment variable'ı eklediniz mi?
- Deploy sonrası mı eklediniz? → Yeniden deploy edin

### "redirect_uri_mismatch"

- Google Cloud Console'da redirect URI'yi kontrol edin
- Vercel domain'inizi ekleyin: `https://your-project.vercel.app/api/auth/callback/google`

### "Unauthorized email"

- `ALLOWED_EMAILS` environment variable'ını kontrol edin
- Değer: `sercinyous@gmail.com` (tam olarak)

### Build Hatası

- `npm run build` komutunu local'de test edin
- Hata loglarını kontrol edin

## ✅ Hazır!

Tüm kontroller tamamlandı. Vercel'e deploy edebilirsiniz!