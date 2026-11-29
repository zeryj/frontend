# Sekotsu (Frontend) — Platform Aspirasi Siswa

> **Antarmuka web (Frontend) untuk platform manajemen aspirasi siswa**, dibangun dengan **Next.js 16 (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan integrasi autentikasi **NextAuth.js** serta **TanStack Query**.

🔗 **Backend Repository:** [github.com/zeryj/backend](https://github.com/zeryj/backend)

---

## 🎥 Video Demo

**[Video Demo Aplikasi Sekotsu](https://drive.google.com/file/d/1YbNS2gVRZZjvtl6elzj7P-kpZtUQ4y5J/view?usp=drive_link)**
> 

**Sorotan dalam video:**
- Alur login berbasis role (`Student` & `Admin`)
- Pembuatan aspirasi baru, penyimpanan *draft*, pengunggahan foto, hingga fitur *trash/restore*
- Dashboard statistik admin, pembaruan status aspirasi, dan pemberian *feedback*
- Tampilan antarmuka responsif di desktop maupun perangkat *mobile*

---

## 🎯 Overview

Repository ini merupakan sisi antarmuka pengguna (*client-side* & SSR) dari aplikasi **Sekotsu** yang berkomunikasi dengan REST API Laravel:
- **Portal Siswa:** Formulir pengajuan aspirasi dengan pratinjau unggah foto, penyimpanan *draft*, pemulihan data terhapus (*trash/restore*), filter multi-kriteria, dan tampilan detail tanggapan admin.
- **Dashboard Admin:** Visualisasi ringkasan status aspirasi, tabel manajemen data dengan paginasi, pembaruan status tindak lanjut, serta manajemen kategori dan pengguna.

---

## ✨ Frontend Features

- **Role-Based Routing & Session:** Proteksi halaman berbasis peran (`student` dan `admin`) menggunakan **NextAuth.js (JWT Strategy)**.
- **Server State & Caching:** Pengambilan dan sinkronisasi data API yang efisien menggunakan **TanStack Query**.
- **Interactive UI Components:** Komponen modular seperti *popup modal*, filter dinamis, indikator status warna (*Draft*, *Pending*, *InProgress*, *Completed*, *Rejected*), dan notifikasi *toast* (**Sonner**).
- **Responsive Design:** Tata letak adaptif untuk layar desktop, tablet, maupun *smartphone* menggunakan **Tailwind CSS 4**.

---

## 🛠 Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | Next.js (App Router) | 16.x |
| **UI Library** | React | 19.x |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS | 4.x |
| **Data Fetching** | TanStack Query & Axios | 5.x |
| **Authentication** | NextAuth.js | 4.x |
| **Icons & Feedback** | React Icons, Sonner | 5.x / 2.x |

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── api/auth/[...nextauth]/    # Konfigurasi autentikasi NextAuth
│   ├── siswa/
│   │   ├── aspirasi/[id]/         # Detail aspirasi & feedback
│   │   ├── draft/[id]/            # Pengelolaan draft siswa
│   │   └── trash/[id]/            # Pemulihan / hapus permanen aspirasi
│   ├── admin/
│   │   ├── Dashboard/             # Statistik, tabel data & filter aspirasi
│   │   ├── users/                 # Manajemen pengguna
│   │   └── category/              # Manajemen kategori aspirasi
│   └── Login/                     # Halaman autentikasi
├── components/                    # Reusable UI (CarddataAdmin, FilterPopup, FormPopup, dll.)
├── hooks/                         # Custom hooks (useAspirasiDetail, useAspirasiFilter, dll.)
├── service/                       # Konfigurasi Axios & pemanggilan endpoint API
└── types/                         # Definisi tipe data TypeScript
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 20 & npm
- **Backend API** sudah berjalan di lokal (lihat panduan di [zeryj/backend](https://github.com/zeryj/backend))

### Instalasi & Menjalankan di Lokal
1. **Clone repository:**
   ```bash
   git clone https://github.com/zeryj/NAMA-REPO-FRONTEND.git
   cd NAMA-REPO-FRONTEND
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variables:**
   Salin file `.env.example` menjadi `.env.local` dan isi variabel berikut:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   ```

4. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.
