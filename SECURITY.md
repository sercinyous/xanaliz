# Güvenlik Dokümantasyonu

## Güvenlik Özellikleri

### 1. Email Whitelist (İzin Listesi)

Sadece izin verilen email adresleri giriş yapabilir. Bu sayede yetkisiz kullanıcılar sisteme erişemez.

**Yapılandırma:**

`.env.local` veya Vercel Environment Variables:
```bash
ALLOWED_EMAILS=admin@example.com,user@example.com,another@example.com
```

**Nasıl Çalışır:**
- Kullanıcı Google ile giriş yapmaya çalışır
- Sistem email adresini kontrol eder
- Email whitelist'te yoksa giriş reddedilir
- Sadece izin verilen email'ler dashboard'a erişebilir

### 2. Kullanıcı Bazlı Veri İzolasyonu

Her kullanıcının verileri ayrı saklanır. Bir kullanıcı başka bir kullanıcının verilerini göremez.

**Nasıl Çalışır:**
- Her kullanıcının verileri kendi email adresi ile localStorage'da saklanır
- Key formatı: `x_api_token_{email}` ve `x_accounts_{email}`
- Kullanıcı A'nın verileri: `x_api_token_userA@example.com`
- Kullanıcı B'nin verileri: `x_api_token_userB@example.com`
- Birbirlerinin verilerine erişemezler

### 3. Session Yönetimi

- NextAuth.js ile güvenli session yönetimi
- JWT token'lar ile kimlik doğrulama
- Otomatik session yenileme
- Güvenli çıkış işlemi

### 4. Middleware Koruması

- Tüm sayfalar middleware ile korunur
- Giriş yapmamış kullanıcılar otomatik login sayfasına yönlendirilir
- API route'lar korunur

## Güvenlik Best Practices

### ✅ Yapılması Gerekenler

1. **Email Whitelist Kullanın**
   - Production'da mutlaka `ALLOWED_EMAILS` ayarlayın
   - Sadece güvendiğiniz email adreslerini ekleyin

2. **AUTH_SECRET Güvenliği**
   - Güçlü bir secret kullanın (32+ karakter)
   - Production'da environment variable olarak saklayın
   - Asla kod içinde hardcode etmeyin

3. **Google OAuth Credentials**
   - Client ID ve Secret'ı güvenli tutun
   - Vercel'de environment variable olarak saklayın
   - Asla public repository'ye commit etmeyin

4. **HTTPS Kullanın**
   - Vercel otomatik HTTPS sağlar
   - Local development'da da HTTPS kullanın (mümkünse)

### ❌ Yapılmaması Gerekenler

1. **Whitelist'i Boş Bırakmayın**
   - Production'da `ALLOWED_EMAILS` boş bırakılırsa herkes giriş yapabilir
   - Mutlaka en az bir email ekleyin

2. **Credentials'ları Paylaşmayın**
   - Google OAuth credentials'ları asla paylaşmayın
   - AUTH_SECRET'ı asla paylaşmayın

3. **LocalStorage Güvenliği**
   - X API token'lar localStorage'da saklanır
   - Production'da daha güvenli bir çözüm (database) kullanılabilir

## Email Whitelist Yönetimi

### Yeni Kullanıcı Ekleme

1. `.env.local` veya Vercel Environment Variables'ı açın
2. `ALLOWED_EMAILS` değişkenini bulun
3. Yeni email'i virgülle ayırarak ekleyin:
   ```bash
   ALLOWED_EMAILS=admin@example.com,newuser@example.com
   ```
4. Vercel'de değişiklik yaptıysanız yeniden deploy edin

### Kullanıcı Kaldırma

1. `ALLOWED_EMAILS`'den email'i kaldırın
2. Kullanıcı bir sonraki giriş denemesinde reddedilecek
3. Mevcut session'ı geçersiz olmaz, ancak yeniden giriş yapamaz

## Sorun Giderme

### "Giriş reddedildi" Hatası

- Email adresinizin `ALLOWED_EMAILS` listesinde olduğundan emin olun
- Email adresi tam olarak eşleşmeli (büyük/küçük harf duyarsız)
- Environment variable'ın doğru yüklendiğinden emin olun

### Başkasının Verilerini Görüyorum

- Bu durum normalde olmamalı
- Her kullanıcının verileri kendi email'i ile izole edilir
- Eğer sorun devam ederse, localStorage'ı temizleyin ve yeniden giriş yapın

## İleri Seviye Güvenlik

### Database Entegrasyonu

Production'da daha güvenli bir çözüm için:
- Verileri database'de saklayın (PostgreSQL, MongoDB, vb.)
- Kullanıcı bazlı veri izolasyonu database seviyesinde
- API token'ları şifrelenmiş olarak saklayın

### Role-Based Access Control (RBAC)

İleride eklenebilir:
- Admin, User, Viewer gibi roller
- Her rol için farklı yetkiler
- Database'de rol yönetimi