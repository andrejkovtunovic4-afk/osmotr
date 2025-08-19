[Uploading README-mobile.md…]()
# Мобильная сборка (Android + iOS) — Осмотр зданий
Разработчик: **Арген**

Этот пакет помогает упаковать вашу существующую веб‑форму (Vite/React + PWA) в нативные приложения для Android и iOS с помощью **Capacitor**.

## 0) Требования
- Node.js 18+
- Xcode 15+ (для iOS), Android Studio (для Android)
- Аккаунт разработчика Apple/Google для публикации

## 1) Установка зависимостей в проекте
В вашем основном проекте (где лежит фронтенд‑код):
```bash
npm i @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios -D
npm i @capacitor/assets -D
```

## 2) Файлы из этого пакета
- `capacitor.config.ts` — конфигурация Capacitor (appId: com.argen.inspection)
- `Info.plist.additions.xml` — ключи для камеры/фото (iOS)
- `AndroidManifest.additions.xml` — разрешения (Android)
- `package.snippet.json` — пример секции scripts/devDeps
- `ABOUT.txt` — как отобразить «Разработчик: Арген» в UI
- `ICONS/` — положите сюда иконки, используйте `capacitor-assets`

Скопируйте `capacitor.config.ts` в корень проекта. Если у вас уже есть конфиг — объедините настройки.

## 3) PWA ресурсы
Убедитесь, что в `public/` есть:
- `sw.js` (с обработчиком SKIP_WAITING),
- `manifest.webmanifest`,
- `icons/icon-192.png` и `icons/icon-512.png`,
- `pricing_defects_detailed.csv`,
- `models/defect-detector.onnx`.

## 4) Билд веб‑части
```bash
npm run build
```
Сгенерируется каталог `dist/` (используется Capacitor).

## 5) Инициализация и платформы
```bash
npx cap init "Осмотр зданий" com.argen.inspection --web-dir=dist
npx cap add android
npx cap add ios
npx cap copy
npx cap sync
```

## 6) Иконки и сплэши
Положите исходную иконку 512×512 в `public/icons/icon-512.png` и выполните:
```bash
npx capacitor-assets generate --android --ios --icon public/icons/icon-512.png --splash public/icons/icon-512.png
```

## 7) Разрешения
- **Android:** откройте `android/app/src/main/AndroidManifest.xml` и добавьте содержимое `AndroidManifest.additions.xml`.
- **iOS:** в Xcode добавьте ключи из `Info.plist.additions.xml` в `App/App/Info.plist`.

## 8) Открыть проекты
```bash
npx cap open android
npx cap open ios
```

## 9) Сборка релизов
### Android (AAB/APK)
1. В Android Studio: Build > Generate Signed Bundle/APK → Android App Bundle.
2. Загрузите `.aab` в Google Play Console или поделитесь `.apk` напрямую (включите «Неизвестные источники» на устройстве).

### iOS (IPA/TestFlight)
1. Xcode: Product > Archive → Distribute via App Store Connect (TestFlight/App Store).
2. Нужны Bundle ID и сертификаты/профили в Apple Developer.

## 10) Отображение «Разработчик: Арген» в приложении
В вашем React‑коде добавьте в футер:
```jsx
<div className="text-xs text-gray-500 mt-8">
  Разработчик: <b>Арген</b>
</div>
```

## 11) Замечания по Service Worker в нативе
Внутри WebView сервис‑воркер может быть проигнорирован. Это **не критично**: все ресурсы упакованы в приложение и доступны офлайн.
Для обновления офлайна используйте кнопку «Обновить офлайн‑ресурсы» (она вызывает `registration.update()` и SKIP_WAITING, если доступно).

---
© 2025-08-19 Арген
