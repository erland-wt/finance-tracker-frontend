# 📊 Personal Finance Tracker - Full-Stack Solution

<!-- Frontend -->
![Next.js](https://img.shields.io/badge/Next.js-16+-black?style=for-the-badge&logo=next.js) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

<!-- Backend & Language -->
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

<!-- Database & Cloud -->
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)

<!-- Features -->
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

Aplikasi manajemen keuangan pribadi full-stack yang dikembangkan untuk memberikan solusi pemantauan arus kas yang presisi, aman, dan dapat diakses dari mana saja. Proyek ini mendemonstrasikan integrasi antara Frontend modern dengan arsitektur Backend yang tangguh dan penyimpanan data berbasis cloud.

🌐 **Live Demo:**  https://fintracker-v1.vercel.app 

---

## ✨ Fitur Unggulan (Core Features)

- 🔐 **Full-Stack Authentication:** Implementasi sistem otentikasi aman menggunakan **JWT (JSON Web Tokens)** dan sistem "Remember Me" berbasis hashed tokens dan cookies.

- 📸 **AI-Powered Receipt Scanner (OCR):** Fitur pemindai struk berbasis kecerdasan buatan (Tesseract.js) yang memproses gambar secara langsung di sisi klien untuk ekstraksi data yang cepat.

- 📊 **Dynamic Dashboard:** Visualisasi arus kas real-time yang terintegrasi dengan database PostgreSQL (via Prisma ORM), memberikan insight keuangan yang akurat.

- 📱 **PWA & Offline Support:** Aplikasi dapat diinstal ke perangkat (mobile/desktop) dan mendukung mode offline menggunakan Service Workers.

- 📥 **Excel Export:** Fungsionalitas konversi data JSON ke *spreadsheet* (`.xlsx`) untuk kebutuhan pelaporan tingkat lanjut.

- 🛡️ **Data Consistency:** Sinkronisasi data antara client dan server untuk memastikan integritas informasi finansial pengguna di mana pun mereka berada.

## 🏗️ Arsitektur Teknologi

Proyek ini dibangun menggunakan pendekatan modular untuk menjaga skalabilitas dan kemudahan maintenance:

**Frontend (Next.js)**

- **Atomic Design Methodology:** Struktur komponen yang terbagi menjadi atoms, molecules, dan organisms untuk efisiensi kode.

- **Responsive Styling:** UI modern dengan Tailwind CSS.

**Backend (Express.js)**

- **Server-Side API:** RESTful API untuk menangani transaksi, kategori, dan otentikasi.

- **ORM:** Prisma untuk manajemen database PostgreSQL yang type-safe.

- **Storage:** Integrasi Cloudinary untuk manajemen aset media.

## 🛠️ Tech Stack & Services

- **Frontend:** Next.js (App Router), Tailwind CSS, React-Hot-Toast

- **Backend:** Express.js, TypeScript, Multer, JWT, Bcrypt

- **Database:** PostgreSQL (Hosted by Neon.tech)

- **Storage:** Cloudinary (Image Assets)

- **Deployment:** Vercel (Frontend), Render (Backend)

## 🚀 Panduan Instalasi (Getting Started)

Jika Anda ingin menjalankan proyek ini di local environment:

1. Clone repositori ini
```bash
git clone https://github.com/erland-wt/finance-tracker-frontend.git
git clone https://github.com/erland-wt/finance-tracker-backend.git
```

2. Setup Backend
```bash
cd finance-tracker-backend
npm install
# Buat file .env dan isi dengan DATABASE_URL, JWT_SECRET, dll
npx prisma db push
npm run dev
```

3. Setup Frontend
```bash
cd finance-tracker-frontend
npm install
# Buat file .env dan arahkan BASE_URL ke http://localhost:5000/api/v1
npm run dev
```

---

Didesain dan dikembangkan sebagai bagian dari komitmen untuk terus menciptakan solusi perangkat lunak yang scalable, maintainable, dan bermanfaat bagi pengguna akhir.

---
Author: **ERLAND WIDYATAMAKA**

LinkedIn: https://www.linkedin.com/in/erland-widyatamaka

Portfolio: https://erland-widyatamaka.vercel.app