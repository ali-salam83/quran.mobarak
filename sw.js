// مسیر: composeApp/src/wasmJsMain/resources/sw.js
//
// دو مقدار زیر را Gradle بعد از ساخت نسخه‌ی نهایی جایگزین می‌کند (به build.gradle.kts نگاه کنید):
//   - a0fc198e034b  → هش محتوای همه‌ی فایل‌ها
//   - ["0448c649ab95aec9bc66.wasm","IconQuranMobarak.png","bfa5198fb2fe683c613a.wasm","composeResources/quranmobarak.shared.generated.resources/drawable/HomeScreenImage.png","composeResources/quranmobarak.shared.generated.resources/drawable/iconBook.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmark.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmarkPage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmarks.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconLastView.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconList.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconMadine.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconMake.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconPageOne.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconRandomPage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconRotatingPhone.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconTrue.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsBack.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsClose.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsDown.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsDownload.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsHome.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsLanguage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsMenu.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsOptions.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsPause.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsPlay.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsSearch.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsStar.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsStar2.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsettings.xml","composeResources/quranmobarak.shared.generated.resources/drawable/logo.png","composeResources/quranmobarak.shared.generated.resources/drawable/paternBackground.png","composeResources/quranmobarak.shared.generated.resources/drawable/quranmobarak_min_copy.xml","composeResources/quranmobarak.shared.generated.resources/font/B_Nazanin.ttf","composeResources/quranmobarak.shared.generated.resources/font/IRZar.ttf","composeResources/quranmobarak.shared.generated.resources/font/KFGQPC_HAFS_Uthmanic_Script-Regular.ttf","index.html","manifest.webmanifest","styles.css","webApp.js","webApp.js.LICENSE.txt"] → فهرست همه‌ی فایل‌های خروجی
// در حالت توسعه (dev) مقدارها همین‌طور می‌مانند و چیزی کش نمی‌شود.

const CACHE_NAME = 'quran-mobarak-a0fc198e034b';
const PRECACHE = ["0448c649ab95aec9bc66.wasm","IconQuranMobarak.png","bfa5198fb2fe683c613a.wasm","composeResources/quranmobarak.shared.generated.resources/drawable/HomeScreenImage.png","composeResources/quranmobarak.shared.generated.resources/drawable/iconBook.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmark.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmarkPage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmarks.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconLastView.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconList.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconMadine.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconMake.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconPageOne.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconRandomPage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconRotatingPhone.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconTrue.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsBack.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsClose.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsDown.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsDownload.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsHome.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsLanguage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsMenu.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsOptions.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsPause.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsPlay.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsSearch.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsStar.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsStar2.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsettings.xml","composeResources/quranmobarak.shared.generated.resources/drawable/logo.png","composeResources/quranmobarak.shared.generated.resources/drawable/paternBackground.png","composeResources/quranmobarak.shared.generated.resources/drawable/quranmobarak_min_copy.xml","composeResources/quranmobarak.shared.generated.resources/font/B_Nazanin.ttf","composeResources/quranmobarak.shared.generated.resources/font/IRZar.ttf","composeResources/quranmobarak.shared.generated.resources/font/KFGQPC_HAFS_Uthmanic_Script-Regular.ttf","index.html","manifest.webmanifest","styles.css","webApp.js","webApp.js.LICENSE.txt"];

// نصب: در همان بار اول همه‌ی فایل‌ها (js ، wasm ، منابع ، فونت‌ها ، آیکن‌ها) کش می‌شوند
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(PRECACHE.map((file) => new Request(file, { cache: 'reload' })))
    )
  );
});

// فعال‌سازی: کش نسخه‌های قدیمی پاک می‌شود
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('quran-mobarak-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

// درخواست‌ها: اول کش، اگر نبود شبکه
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // مثلاً فایل‌های صوتی روی سرور دیگر

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;

      // باز کردن خود برنامه بدون اینترنت
      if (request.mode === 'navigate') {
        const index = await cache.match('index.html');
        if (index) return index;
      }

      return fetch(request);
    })()
  );
});
