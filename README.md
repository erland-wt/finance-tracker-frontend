# 📊 Personal Finance Tracker - Smart & Offline-Ready

![Next.js](https://img.shields.io/badge/Next.js-16+-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-20+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

Sebuah aplikasi manajemen keuangan pribadi modern yang dirancang dengan performa tinggi dan fokus pada *User Experience*. Aplikasi ini mendemonstrasikan implementasi fitur *Full-Stack* di sisi klien (*Client-Side Architecture*) yang dilengkapi dengan kecerdasan buatan untuk pemindaian struk, fungsionalitas *Progressive Web App* (PWA), serta visualisasi data yang interaktif.

🌐 **Live Demo:** [Masukkan Link Vercel Anda di Sini Nanti]

---

## ✨ Fitur Unggulan (Core Features)

- 📸 **Smart Receipt Scanner (OCR):** Memanfaatkan `tesseract.js` yang digabungkan dengan algoritma *Image Preprocessing* (Canvas API) khusus untuk membaca teks struk belanja secara otomatis dan akurat langsung dari *browser* tanpa memerlukan *backend* eksternal.

- 📱 **Progressive Web App (PWA):** Dapat diinstal secara *native* di perangkat *mobile* (Android/iOS) maupun *desktop* (Windows/Mac), lengkap dengan dukungan *Offline Mode* yang dikelola oleh *Service Workers*.

- 📊 **Interactive Dashboard:** Visualisasi arus kas secara *real-time* menggunakan *Pie Chart* dan sistem prediksi keuangan berbasis kalkulasi data historis.
- 💾 **Persisten & Aman:** Mengamankan privasi pengguna dengan menyimpan seluruh data sensitif finansial di `localStorage` (*Zero-Server Knowledge*).
- 📥 **Excel Export:** Fungsionalitas konversi data JSON ke *spreadsheet* (`.xlsx`) untuk kebutuhan pelaporan tingkat lanjut.
- 🛡️ **Authentication Flow:** Simulasi sistem otentikasi dengan proteksi *route* yang ketat antar halaman.

## 🏗️ Arsitektur & Struktur Kode

Proyek ini dibangun dengan menerapkan prinsip **Atomic Design Methodology** untuk memastikan *Clean Code*, reusabilitas tingkat tinggi, dan skalabilitas jika aplikasi dikembangkan lebih lanjut.

```text
src/
├── components/
│   ├── ui/
│   │   ├── atoms/       # Komponen dasar (Button, Input, Icon, Avatar)
│   │   ├── molecules/   # Gabungan atom (FormField, ConfirmDialog)
│   │   └── organisms/   # Fitur kompleks (TransactionTable, ReceiptScanner, AppSidebar)
├── hooks/             # Custom React Hooks untuk ekstraksi logika bisnis
├── services/          # Simulasi pemanggilan API / manipulasi LocalStorage
└── app/               # Next.js App Router (Pages & Layouts)
```

## 🛠️ Tech Stack & Libraries

- Framework: Next.js (App Router)

- Styling: Tailwind CSS

- AI / Machine Learning: Tesseract.js (Client-side OCR)

- PWA Ecosystem: @ducanh2912/next-pwa

- UI Feedback: React Hot Toast

- Deployment: Vercel

## 🚀 Panduan Instalasi (Getting Started)

Jika Anda ingin menjalankan proyek ini di local environment:

1. Clone repositori ini
```bash
git clone [https://github.com/](https://github.com/)[USERNAME-GITHUB-ANDA]/personal-finance-tracker.git
```

2. Masuk ke dalam direktori proyek
```bash
cd personal-finance-tracker
```

3. Instal dependensi
```bash
npm install
```

4. Jalankan server pengembangan
```bash
npm run dev
```

5. Buka http://localhost:3000 di browser Anda untuk melihat hasil akhirnya.

---

Didesain dan dikembangkan sebagai bagian dari komitmen untuk terus menciptakan solusi perangkat lunak yang scalable, maintainable, dan bermanfaat bagi pengguna akhir.