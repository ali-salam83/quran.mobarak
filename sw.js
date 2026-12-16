// دو مقدار زیر را Gradle بعد از ساخت نسخه‌ی نهایی جایگزین می‌کند (به build.gradle.kts نگاه کنید):
//   - نسخه‌ی کش  → هش محتوای همه‌ی فایل‌ها
//   - فهرست پیش‌کش → همه‌ی فایل‌های خروجی
//   - حجم هر فایل → برای نمایش درصد پیشرفت در اولین باز شدن برنامه
// در حالت توسعه (dev) مقدارها همین‌طور می‌مانند و چیزی کش نمی‌شود.

const CACHE_NAME = 'quran-mobarak-927e21b3876d';
const PRECACHE = ["02c640d8c355978f7225.wasm","IconQuranMobarak.png","bfa5198fb2fe683c613a.wasm","composeResources/quranmobarak.shared.generated.resources/drawable/HomeScreenImage.png","composeResources/quranmobarak.shared.generated.resources/drawable/iconBook.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmark.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmarkPage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconBookmarks.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconLastView.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconList.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconMadine.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconMake.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconPageOne.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconRandomPage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconRotatingPhone.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconTrue.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsBack.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsClose.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsDown.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsDownload.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsHome.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsLanguage.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsMenu.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsOptions.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsPause.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsPlay.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsSearch.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsStar.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsStar2.xml","composeResources/quranmobarak.shared.generated.resources/drawable/iconsettings.xml","composeResources/quranmobarak.shared.generated.resources/drawable/logo.png","composeResources/quranmobarak.shared.generated.resources/drawable/paternBackground.png","composeResources/quranmobarak.shared.generated.resources/drawable/quranmobarak_min_copy.xml","composeResources/quranmobarak.shared.generated.resources/font/B_Nazanin.ttf","composeResources/quranmobarak.shared.generated.resources/font/IRZar.ttf","composeResources/quranmobarak.shared.generated.resources/font/KFGQPC_HAFS_Uthmanic_Script-Regular.ttf","index.html","manifest.webmanifest","styles.css","webApp.js","webApp.js.LICENSE.txt"];
const PRECACHE_SIZES = [10466966,87563,8640316,542704,2555,3019,3154,1904,6137,1490,36246,6304,2889,4758,1733,768,967,1089,735,1273,1480,1753,1819,4586,357,901,544,1695,1218,2613,170965,312183,12968,60820,211832,318656,23740,595,102,535170,1298];   // حجم هر فایل (به بایت) به همان ترتیب فهرست بالا

// چند فایل هم‌زمان دانلود شود
const PRECACHE_CONCURRENCY = 6;

// کش فایل‌های صوتی دانلودشده (توسط خود برنامه ساخته می‌شود و هرگز نباید پاک شود)
const AUDIO_CACHE = 'quran-mobarak-audio';

// پیام به همه‌ی صفحه‌های باز (حتی صفحه‌ای که هنوز تحت کنترل این سرویس‌ورکر نیست)
async function broadcast(message) {
  const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  list.forEach((client) => client.postMessage(message));
}

// کش‌کردن همه‌ی فایل‌ها با گزارش درصد پیشرفت به صفحه
async function precacheAll(cache) {
  const total = PRECACHE_SIZES.reduce((a, b) => a + b, 0);
  let loaded = 0;
  let lastSent = 0;

  function report() {
    const now = Date.now();
    if (now - lastSent < 120) return;   // پیام زیاد نفرستیم
    lastSent = now;
    const percent = total > 0 ? Math.min(99, Math.floor((loaded / total) * 100)) : 0;
    broadcast({ type: 'PRECACHE_PROGRESS', percent });
  }

  // فایل‌های بزرگ اول شروع می‌شوند تا انتهای کار منتظر یک فایل حجیم نمانیم
  const order = PRECACHE.map((_, i) => i).sort((a, b) => (PRECACHE_SIZES[b] || 0) - (PRECACHE_SIZES[a] || 0));
  let next = 0;

  async function worker() {
    while (next < order.length) {
      const i = order[next++];
      const file = PRECACHE[i];
      const size = PRECACHE_SIZES[i] || 0;

      // اگر بار قبل (نصب نیمه‌کاره) همین فایل کامل کش شده، دوباره دانلود نمی‌شود (محتوای هر نسخه ثابت است)
      if (await cache.match(file)) { loaded += size; report(); continue; }

      const response = await fetch(new Request(file, { cache: 'reload' }));
      if (!response.ok) throw new Error('precache failed: ' + file + ' (' + response.status + ')');

      // شمارش بایت‌های دریافتی روی یک نسخه‌ی کپی، همزمان با ذخیره‌ی نسخه‌ی اصلی در کش
      let counting = Promise.resolve();
      if (response.body) {
        const reader = response.clone().body.getReader();
        counting = (async () => {
          for (;;) {
            const r = await reader.read();
            if (r.done) break;
            loaded += r.value.length;
            report();
          }
        })();
      } else {
        loaded += size;
      }
      await Promise.all([cache.put(file, response), counting]);
    }
  }

  await Promise.all(Array.from({ length: PRECACHE_CONCURRENCY }, worker));
}

// نصب: همه‌ی فایل‌ها کش می‌شوند و بلافاصله نسخه‌ی جدید جایگزین نسخه‌ی قبلی می‌شود (بدون انتظار برای بسته شدن برنامه)
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        await precacheAll(cache);
      } catch (err) {
        await broadcast({ type: 'PRECACHE_FAILED' });
        throw err;   // نصب ناموفق؛ مرورگر دفعه‌ی بعد دوباره تلاش می‌کند (فایل‌های کامل‌شده دوباره دانلود نمی‌شوند)
      }
      await broadcast({ type: 'PRECACHE_DONE' });
      await self.skipWaiting();
    })()
  );
});

// فعال‌سازی: کش نسخه‌های قدیمیِ برنامه پاک می‌شود (کش صوت دست‌نخورده می‌ماند)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('quran-mobarak-') && key !== CACHE_NAME && key !== AUDIO_CACHE)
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

// صفحه نسخه‌ی در حال اجرا را می‌پرسد تا بفهمد بین دو بار باز شدن، برنامه آپدیت شده یا نه
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});