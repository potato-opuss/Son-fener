# Son Fener — Proje Hafıza Dosyası

## 1. Oyun Konsepti
- **Tür:** 2D, yandan görünümlü, piksel sanat (pixel-art) roguelite zindan oyunu.
- **Ana Mekanik:** Karakter elinde fenerle yeraltı zindanına iner. Fenerin ışığı hem zaman hem güç kaynağıdır. Işık azaldıkça görüş daralır ve düşmanlar güçlenir. Yağ bularak fener doldurulur.
- **İlerleme:** Katlar rastgele oluşur. Ölünce kampa dönülür ve toplanan altınla kalıcı geliştirmeler alınır.
- **Sürümler:** Ücretsiz sürüm (ilk bölge) ve tek seferlik satın alınan tam sürüm (4 bölge + son boss).

## 2. Teknik Kurallar
- **Motor ve Mimari:** Phaser 3, düz JavaScript, ES modülleri (`type="module"`), derleme (build) adımı yok.
- **Tam Çevrimdışı Çalışma (GitHub Pages + Capacitor Android APK):**
  - Phaser `lib/phaser.min.js` üzerinden yerel yüklenir (CDN yasak).
  - Font `assets/fonts/` klasöründen `@font-face` ile yerel yüklenir (`PixelifySans-Regular.ttf`).
  - Dışarıya hiçbir ağ bağlantısı yapılmaz.
- **Ekran ve Ölçekleme:** `640x360` yatay çözünürlük, `[invalid URL]`, `[invalid URL]_BOTH`, `pixelArt: true`, `roundPixels: true`.
- **Sabit Ölçüler:** Zemin/duvar kareleri `32x32` px, karakter `32x48` px, güvenli kenar boşluğu `24` px (çentikli telefonlar için `viewport-fit=cover` + `env(safe-area-inset-*)`).
- **Modülerlik:** Her sahne ve sistem kendi dosyasında durur.
- **Metin Yönetimi:** Tüm oyun metinleri `src/config/texts.js` içindedir; koda doğrudan metin gömülmez.
- **Ses Notu:** Mobil tarayıcılar sesi ilk kullanıcı dokunuşuna kadar engeller; ileride kurulacak `AudioManager` ilk `pointerdown` ile ses bağlamını açacaktır.
- **Yönlendirme:** Dikey tutuşta `"Lütfen telefonunu yan çevir"` uyarısı gösterilir.
- **Font Bekleme:** `BootScene`, `document.fonts` hazır olmadan `MenuScene`'e geçmez.

## 3. Dosya Yapısı
```text
son-fener/
  index.html
  [invalid URL]
  lib/
    phaser.min.js
  src/
    main.js
    config/
      constants.js
      texts.js
    systems/
      SaveManager.js
    scenes/
      BootScene.js
      MenuScene.js
      SettingsScene.js
      GameScene.js
  assets/
    fonts/
      PixelifySans-Regular.ttf
    images/
      menu-bg.png
      logo.png
      button.png
      button-pressed.png
