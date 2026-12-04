cat << 'EOF' > README.md

# Modul 8: Pengenalan Next.js 16, Autentikasi & Proteksi Halaman

Repositori ini berisi implementasi aplikasi web full-stack menggunakan **Next.js 16 (App Router)**, **TypeScript**, **Prisma ORM (v6)**, **bcryptjs**, dan **MySQL** untuk **Praktikum Pemrograman Web 2026**, lengkap dengan fitur tugas terstruktur.

## Fitur Utama

- **Registrasi & Login Akun:** Pendaftaran akun baru dengan validasi input dan enkripsi kata sandi menggunakan `bcryptjs`, serta autentikasi login ke database MySQL.
- **HTTP-Only Session Cookie:** Menyimpan status sesi login pada cookie `praktikum_session` (`httpOnly`, `sameSite: "lax"`) melalui Next.js Server Actions (`actions/auth.ts`).
- **Proteksi Rute (`proxy.ts`):** Mengalihkan akses `/dashboard` (termasuk `/dashboard/profile`) ke `/login` jika belum memiliki cookie sesi, dan mengalihkan `/login` atau `/register` ke `/dashboard` jika sudah masuk.
- **Kolom NIM (`nim`):** Mendukung input NIM opsional saat registrasi dan menyimpannya ke model `User` di MySQL.
- **Halaman Profil Terproteksi (`/dashboard/profile`):** Menampilkan Nama Lengkap, NIM, Email, dan Hak Akses pengguna dari cookie sesi aktif.
- **Template Environment (`.env.example`):** Menyediakan contoh struktur variabel lingkungan tanpa kredensial sensitif.

## Struktur Proyek (Ringkas)

- `.env` & `.env.example` — Konfigurasi variabel lingkungan (`DATABASE_URL`, `APP_NAME`, `SESSION_SECRET`).
- `prisma/schema.prisma` — Definisi skema database dan model `User`.
- `lib/prisma.ts` — Instance tunggal `PrismaClient` untuk koneksi database.
- `actions/auth.ts` — Server Actions untuk `registerAction`, `loginAction`, dan `logoutAction`.
- `proxy.ts` — Middleware/proxy proteksi rute halaman.
- `app/page.tsx` — Halaman beranda portal praktikum.
- `app/register/page.tsx` — Halaman registrasi akun.
- `app/login/page.tsx` — Halaman login sistem.
- `app/dashboard/page.tsx` — Halaman dashboard terproteksi & informasi sesi.
- `app/dashboard/profile/page.tsx` — Halaman profil pengguna terproteksi.

## Cara Menjalankan di Lokal

1. Pastikan layanan **MySQL** aktif dan database `db_praktikum_modul8` sudah dibuat.
2. Salin `.env.example` menjadi `.env` (jika belum ada) lalu sesuaikan nilai `DATABASE_URL`, `APP_NAME`, dan `SESSION_SECRET`.
3. Pasang dependensi dan sinkronkan skema ke database:
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   ```
