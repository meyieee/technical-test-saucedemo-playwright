# SauceDemo Automation Test (Playwright)

Automation test untuk https://www.saucedemo.com/

## Skenario

**Flow utama (sesuai requirement)**

1. Login ke homepage
2. Klik "Add to cart" pada suatu barang
3. Klik icon "Cart" untuk redirect ke page Cart
4. Klik button "Checkout"

**Tambahan (negative case)**

- User yang di-lock tidak bisa login

## Prasyarat

- Node.js

## Cara Menjalankan

```bash
npm install
npx playwright install chromium
npm test
npm run report
```

Video setiap test dapat dilihat di dalam laporan HTML.

## Struktur

- `tests/Checkout.spec.ts` : skenario test
- `playwright.config.ts` : konfigurasi Playwright
