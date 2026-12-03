# Ringalo Android layihəsi

Bu layihə təqdim edilmiş `ringalo (1).html` proqramının Android üçün Capacitor/WebView layihəsinə çevrilmiş mənbə paketidir.

## Nə dəyişdirildi
- Mövcud Ringalo HTML interfeysi `www/index.html` olaraq saxlanıldı.
- Android üçün Capacitor konfiqurasiyası və npm layihəsi əlavə edildi.
- PeerJS və EmailJS brauzer faylları npm asılılıqlarından `www/vendor/` qovluğuna köçürülür; əsas HTML artıq bu iki kitabxananı CDN-dən yükləmir.
- Xarici AI Studio iframe skripti çıxarıldı.
- PWA manifesti ayrıca fayla keçirildi; tətbiq qabığı üçün Service Worker əlavə edildi.
- Tətbiq ikonu SVG olaraq ayrıca saxlanıldı.
- Client-side HTML-də yerləşdirilmiş admin başlanğıc sirrləri çıxarıldı. Admin hesabı backend vasitəsilə təhlükəsiz provision edilməlidir.

## Lazım olan mühit
- Node.js 20+ (Node 22 tövsiyə olunur)
- Android Studio (Android SDK və platform-tools daxil)
- JDK 21 (Capacitor 7 üçün)
- Android cihazı və ya emulator

## Android layihəsini yaratmaq və açmaq
Layihə qovluğunda terminal açın. `cap add android` Android Studio layihəsini ilkin dəfə yaradır; bu əməliyyat internet bağlantısı tələb edir:

```bash
npm install
npm run assets:prepare
npx cap add android
npm run cap:sync
npx cap open android
```

Android Studio-da Gradle sync tamamlandıqdan sonra cihazı seçib Run edin. Debug APK üçün Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

Sonrakı HTML dəyişikliklərindən sonra:

```bash
npm run cap:sync
```

## Android icazələri
Capacitor Android layihəsini yaratdıqdan sonra icazələr `npm run cap:sync` zamanı `scripts/patch-android-manifest.mjs` vasitəsilə avtomatik əlavə edilir. Yoxlama üçün `android/app/src/main/AndroidManifest.xml` faylında `<application>` elementindən əvvəl aşağıdakı icazələrin olduğunu təsdiqləyin:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="android.permission.WAKE_LOCK" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
```

Mikrofon icazəsi istifadəçidən runtime zamanı da alınmalıdır. Android WebView-in `getUserMedia` sorğusunun native permission prompt-a düzgün ötürülməsini real cihazda yoxlayın. Android versiyasına və Capacitor WebView implementasiyasına görə xüsusi `WebChromeClient.onPermissionRequest` inteqrasiyası tələb oluna bilər; bunu yoxlamadan mikrofonun işlədiyini iddia etmək olmaz.

## Mövcud proqramın vacib məhdudiyyətləri / buraxılışdan əvvəl
1. **Google giriş:** HTML-də Google OAuth Client ID placeholder-dır. Google Cloud Console-da Android/Web OAuth konfiqurasiyası tamamlanmalıdır.
2. **Firebase:** Mövcud proqram Firebase Realtime Database REST endpoint-indən istifadə edir. Firebase Rules mütləq server tərəfində düzgün autentifikasiya və səlahiyyət yoxlaması ilə qorunmalıdır.
3. **Admin təhlükəsizliyi:** Admin PIN/desen kimi imtiyazlı məlumatlar client HTML-də saxlanmamalıdır. Əvvəlki hardcoded admin başlanğıcı çıxarılıb; admin girişini backend-ə köçürmədən aktiv etməyin.
4. **Hesab təhlükəsizliyi:** Mövcud HTML-də PIN/desen və hesab məlumatlarının brauzer yaddaşında saxlanması, həmçinin EmailJS vasitəsilə bəzi hesab dəyişikliklərinin göndərilməsi var. İstehsal buraxılışından əvvəl autentifikasiya, şifrələmə/hash, server-side validation və məxfilik yoxlaması lazımdır.
5. **WebRTC zəngləri:** PeerJS kitabxanası layihəyə lokal paketlənir, lakin PeerServer və ICE/STUN/TURN şəbəkəsi internet tələb edir. İctimai TURN əvəzinə öz TURN serveriniz və məhdudlaşdırılmış etimadnamələr istifadə edin.
6. **Arxa fonda gələn zənglər:** HTML/WebRTC səhifəsi təkbaşına Android-də tətbiq bağlı və ya proses dayandırılmış halda zəng bildirişi təmin etmir. Bunun üçün FCM push, native incoming-call UI və uyğun foreground service/notification inteqrasiyası ayrıca hazırlanmalıdır.
7. **Audio marşrutlaşdırma:** Dinamik/speaker/Bluetooth davranışını müxtəlif Android cihazlarında yoxlayın. Android audio focus və Bluetooth route üçün native audio inteqrasiyası tələb oluna bilər.
8. **Offline:** Service Worker yalnız əsas tətbiq qabığını keşləyir. Giriş, Firebase, Google, PeerJS signaling və WebRTC zəngləri offline işləmir.

## Səs və ikonlar
Mövcud səs effektlərinin əksəriyyəti Web Audio API ilə sintez olunur; ayrıca səs faylı tələb etmir. Vibrasiya `navigator.vibrate` ilə çağırılır. İkonlar HTML daxilində inline SVG/CSS/emoji-dir; əlavə ikon kitabxanası tələb olunmur.

## Yoxlama statusu
- Mənbə HTML-in JavaScript sintaksisi əvvəlcədən `node --check` ilə yoxlanıb.
- Bu paketdə Android Studio/cihaz üzərində real build, mikrofon icazəsi, Bluetooth, push və iki cihaz arasında WebRTC zəngi sınağı aparılmayıb.
- APK build etmək üçün Android Studio/SDK mühiti tələb olunur.

## APK-nı GitHub Actions ilə qurmaq (Android Studio olmadan)
1. Layihəni GitHub repozitoriyasına push edin (`.github/workflows/android-apk.yml` daxildir).
2. **Actions → Build Android APK → Run workflow** (və ya `main`-ə push).
3. İş bitəndə **Artifacts → ringalo-debug-apk** arxivini yükləyin; içindəki `app-debug.apk` telefona qurulur (debug imzalıdır).
4. Play Store üçün release keystore və imzalı `assembleRelease`/AAB lazımdır.

Launcher ikonları `assets/` qovluğundakı şəkillərdən `npm run icons:android` ilə yaradılır.
