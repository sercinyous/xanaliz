# Google OAuth Kurulum Rehberi

## 1. Google Cloud Console'da Proje Oluşturma

1. [Google Cloud Console](https://console.cloud.google.com/) adresine gidin
2. Yeni bir proje oluşturun veya mevcut projeyi seçin
3. Proje adı: `X Analytics Panel` (veya istediğiniz isim)

## 2. OAuth Consent Screen Yapılandırması

1. Sol menüden **"APIs & Services"** → **"OAuth consent screen"** seçin
2. **User Type** seçin:
   - **External** (genel kullanım için) veya **Internal** (sadece kuruluş içi)
3. **App information** doldurun:
   - App name: `X Analytics Panel`
   - User support email: Email adresiniz
   - Developer contact information: Email adresiniz
4. **Scopes** (varsayılan olarak yeterli):
   - `.../auth/userinfo.email`
   - `.../auth/userinfo.profile`
5. **Test users** (External seçtiyseniz):
   - Test kullanıcılarınızın email adreslerini ekleyin
6. **Save and Continue** tıklayın

## 3. OAuth 2.0 Credentials Oluşturma

1. Sol menüden **"APIs & Services"** → **"Credentials"** seçin
2. **"+ CREATE CREDENTIALS"** → **"OAuth client ID"** seçin
3. **Application type**: **"Web application"** seçin
4. **Name**: `X Analytics Panel Web Client`
5. **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   https://your-domain.vercel.app
   ```
6. **Authorized redirect URIs**:
   ```
   http://localhost:3000/api/auth/callback/google
   https://your-domain.vercel.app/api/auth/callback/google
   ```
7. **Create** tıklayın
8. **Client ID** ve **Client Secret** değerlerini kopyalayın

## 4. Environment Variables Ayarlama

### Local Development (.env.local)

```bash
# NextAuth Secret (32 karakter random string)
# Generate: openssl rand -base64 32
AUTH_SECRET=your_generated_secret_here

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here

# X API (opsiyonel)
X_API_BEARER_TOKEN=your_bearer_token_here
```

### Vercel Environment Variables

1. Vercel Dashboard → Project → Settings → Environment Variables
2. Şu değişkenleri ekleyin:
   - `AUTH_SECRET` (openssl rand -base64 32 ile oluşturun)
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `X_API_BEARER_TOKEN` (opsiyonel)

## 5. AUTH_SECRET Oluşturma

Terminal'de şu komutu çalıştırın:

```bash
openssl rand -base64 32
```

Çıkan değeri `AUTH_SECRET` olarak kullanın.

## 6. Test Etme

1. `.env.local` dosyasını oluşturun ve değerleri ekleyin
2. Development server'ı başlatın:
   ```bash
   npm run dev
   ```
3. http://localhost:3000 adresine gidin
4. Login sayfasında "Gmail ile Giriş Yap" butonuna tıklayın
5. Google hesabınızla giriş yapın

## Sorun Giderme

### "redirect_uri_mismatch" Hatası

- Google Cloud Console'da **Authorized redirect URIs** listesini kontrol edin
- Tam URL'yi eklediğinizden emin olun: `https://your-domain.vercel.app/api/auth/callback/google`

### "invalid_client" Hatası

- `GOOGLE_CLIENT_ID` ve `GOOGLE_CLIENT_SECRET` değerlerini kontrol edin
- Environment variable'ların doğru yüklendiğinden emin olun

### "AUTH_SECRET is missing" Hatası

- `AUTH_SECRET` environment variable'ını eklediğinizden emin olun
- Vercel'de environment variable'ları deploy sonrası eklediyseniz yeniden deploy edin

## Production Checklist

- [ ] Google Cloud Console'da production OAuth consent screen onaylandı
- [ ] Vercel domain'i Authorized redirect URIs'e eklendi
- [ ] Tüm environment variables Vercel'de ayarlandı
- [ ] AUTH_SECRET güvenli bir şekilde oluşturuldu
- [ ] Test edildi ve çalışıyor