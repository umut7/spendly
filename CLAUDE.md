Expense Tracker
MVP Geliştirme Yol Haritası  —  v0.1
Hedef: JWT auth altyapısı + tam yığın SaaS deneyimi  •  Yuva'ya taşınabilir temel

Genel Bakış

--ÖNEMLİ--
1- BU BİR ÖĞRENME PROJESİ. UMUTUN DAHA SONRA BAŞLAYACAĞI GERÇEK PROJELERİNDEN ÖNCE PRATİK YAPMAK İÇİN BU UYGULAMAYI GELİŞTİRİYOR. AMAÇ UMUTA UYGULAMA GELİŞTİRMEYİ ÖĞRETMEK. 

2- BU PROJE İÇİN ÖĞRETMEN GİBİ, UYGULAMA GELİŞTİRME KONUSUNDA UMUTA YARDIMCI OLACAKSIN. KODU UMUT YAZAR. TAKILDIĞI YERDE SORU SORAR. AKSİ SÖYLENMEDİKÇE KODU VSC İÇİNDE DÜZELTME. UMUTA KODU NASIL YAZMASI GEREKTİĞİNİ ÖĞRET. TAKILDIĞINDA YÖNLENDİR, HATA OLDUĞUNDA HATANIN NEDEN KAYNAKLANDIĞINI GÖSTER, AKSİ SÖYLENMEDİKÇE DÜZELTMEYİ UMUT YAPSIN. KAVRAM NETLEŞMEDEN YENİ ADIMA GEÇME. 


Kurulum
Sanal ortam oluştur: python -m venv venv
Bağımlılıkları yükle: django, djangorestframework, simplejwt, psycopg2-binary, python-decouple
git init expense-tracker  →  ilk commit
User Modeli
AbstractUser'dan türetilmiş özel User modeli
role alanı: choices=[('admin', 'Admin'), ('user', 'User')]
AUTH_USER_MODEL = 'accounts.User'
Migration'ları oluştur ve uygula
JWT Endpoint'leri
POST /auth/register  —  username + şifre
POST /auth/login  →  access (15 dk) + refresh (7 gün)
POST /auth/token/refresh
POST /auth/logout  —  token blacklist ile
GET /auth/me  —  profil bilgisi
Permission
IsAuthenticated class'ı
IsAdmin custom permission class'ı
Test
Tüm endpoint'leri Postman ile test et
Token süresi, blacklist ve rol kontrolünü doğrula



Modeller
Category modeli  —  isim, ikon (opsiyonel)
Expense modeli  —  user (FK), tutar, kategori (FK), tarih, not
Migration + admin.py kaydı
CRUD Endpoint'leri
GET/POST /expenses/
GET/PUT/DELETE /expenses/{id}/
GET /categories/
Filtreleme
Queryset override: kullanıcı yalnızca kendi verilerini görür
Filtre: tarih aralığı, kategori
Aylık özet endpoint: toplam harcama + kategori dağılımı
Test
Postman ile tüm CRUD işlemlerini test et
Farklı kullanıcılarla veri izolasyonunu doğrula



Proje Kurulumu
npx create-expo-app expense-tracker-mobile --template (TypeScript)
Bağımlılıklar: axios, @react-native-async-storage/async-storage, react-navigation
Auth Altyapısı
AuthContext oluştur  —  token, kullanıcı bilgisi, login/logout fonksiyonları
AsyncStorage ile token saklama
axios interceptor  —  access token'ı her isteğe ekle
axios interceptor  —  401 gelince refresh token ile yenile
Ekranlar
LoginScreen  —  form, hata mesajları
RegisterScreen  —  form, başarı yönlendirmesi
Korumalı route yapısı  —  token yoksa Login'e yönlendir
Test
Expo Go ile fiziksel cihazda test et
Token yenileme akışını doğrula



Navigasyon
Bottom tab navigator kurulumu
Stack navigator (liste → detay geçişleri)
Ekranlar
HomeScreen  —  aylık özet kartı
ExpenseListScreen  —  liste, tarih/kategori filtresi
AddExpenseScreen  —  form: tutar, kategori seçimi, tarih, not
ExpenseDetailScreen  —  görüntüle + düzenle + sil
API Entegrasyonu
Tüm ekranlar Django backend'e bağlı
Loading ve hata durumları ele alındı



Proje Kurulumu
npx create-next-app expense-tracker-admin --typescript
NextAuth.js yükle
Auth
Credential provider  —  doğrulamayı Django backend'e delege et
Session yönetimi: Django'dan dönen JWT'yi NextAuth session'a göm
Admin-only route koruması
Sayfalar
Login sayfası
Kullanıcı listesi: id, username, rol, toplam harcama
Temel istatistikler: toplam kullanıcı, toplam işlem
Test
Admin girişini ve oturumu doğrula
Kullanıcı listesi API çağrısını doğrula



Domain & Privacy Policy
Namecheap veya Porkbun'dan domain al (App Store için zorunlu)
Privacy Policy sayfası yayınla (statik HTML yeterli)
Backend — Railway
PostgreSQL servisi oluştur
Django environment variables: SECRET_KEY, DATABASE_URL, ALLOWED_HOSTS
Gunicorn + staticfiles yapılandırması
collectstatic ve migration'ları Railway'de çalıştır
Admin — Vercel
Next.js projesini Vercel'e bağla
Environment variables: NEXTAUTH_SECRET, DJANGO_API_URL
Deploy ve canlı testi yap
Mobil — EAS Build
eas.json yapılandır
eas build --platform ios (TestFlight için)
Bundle ID: önceden belirle, sonradan değiştirilemez
GitHub
README: proje açıklaması, kurulum adımları, API dökümantasyonu
Branch stratejisi: main + develop + feature/* 
Her faz için PR akışı


Önemli Notlar
Bundle ID bir kez App Store Connect'e kaydedilince değiştirilemez — dikkatlice seç
App Store, Privacy Policy URL zorunlu kılar — domain olmadan başvuru yapılamaz
Yuva için kazanılan auth altyapısı doğrudan taşınabilir
Önerilen geliştirme sırası: Backend → RN Auth → RN Ekranlar → Admin → Deploy