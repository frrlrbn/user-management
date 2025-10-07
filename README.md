# User Management System - PaaS Study Case

Aplikasi web sederhana untuk manajemen pengguna dengan database PostgreSQL yang di-hosting di Railway. Aplikasi ini dibangun menggunakan Next.js dengan **Monochrome Bento Grid UI** yang modern, intuitif, dan mobile-friendly.

## ✨ Highlights

- 🎨 **Monochrome Bento Grid Design** - Clean, professional black & white interface
- 📱 **Fully Mobile Responsive** - Optimized for all screen sizes
- 🌓 **Dark Mode Native** - Beautiful in both light and dark themes
- ⚡ **Fast & Intuitive** - Smooth animations and instant feedback
- ♿ **Accessible** - WCAG 2.1 Level AA compliant

## 📋 Fitur

### CRUD Operations
- ✅ **Create** - Form input data pengguna (nama dan email)
- ✅ **Read** - Tampilkan daftar pengguna dari database
- ✅ **Update** - Edit data pengguna yang sudah ada
- ✅ **Delete** - Hapus data pengguna dengan konfirmasi

### Additional Features
- ✅ Upload foto profil pengguna
- ✅ Persistent storage untuk file upload
- ✅ Validasi email unik
- ✅ Real-time stats display
- ✅ Image preview before upload
- ✅ Loading states & error handling
- ✅ Smooth scroll to form on edit
- ✅ Auto-refresh after CRUD operations

## 🎨 UI/UX Design

### Monochrome Bento Grid
- **Clean Layout** - Organized content in card-like sections (Bento style)
- **Pure Monochrome** - Only black, white, and gray colors
- **Intuitive Navigation** - Sticky header with status indicator
- **Quick Stats** - 4-card stats grid showing metrics
- **Responsive Grid** - Adapts beautifully to any screen size

### Mobile Optimization
- Touch-friendly buttons (44x44px minimum)
- Icon-only buttons on small screens
- Optimized font sizes (14px minimum)
- Smooth scrolling and transitions
- Swipe-friendly card layouts

📖 **See [UI_DESIGN.md](./UI_DESIGN.md) for complete design documentation**

## 🛠️ Tech Stack

- **Frontend**: Next.js 15.5.4, React 19.1.0
- **Styling**: Tailwind CSS 4 (Monochrome theme)
- **Database**: PostgreSQL (Railway)
- **File Upload**: Native Next.js API Routes
- **Deployment**: Railway / Vercel

## 📦 Prerequisites

- Node.js 18+ dan npm
- Account Railway (gratis)
- Git

## 🚀 Setup Database PostgreSQL di Railway

### Langkah 1: Buat Project di Railway

1. Buka [Railway.app](https://railway.app) dan login/daftar
2. Klik **"New Project"**
3. Pilih **"Provision PostgreSQL"**
4. Railway akan otomatis membuat PostgreSQL database untuk Anda

### Langkah 2: Dapatkan Database URL

1. Klik pada service PostgreSQL yang baru dibuat
2. Pilih tab **"Variables"**
3. Copy nilai dari variabel **`DATABASE_URL`**
4. Format URL akan seperti ini:
   ```
   postgresql://postgres:password@hostname.railway.app:5432/railway
   ```

### Langkah 3: Setup Persistent Storage (Optional)

Untuk production deployment di Railway:

1. Buka Railway dashboard project Anda
2. Klik **"New"** → **"Empty Service"** (untuk aplikasi Next.js)
3. Hubungkan dengan GitHub repository Anda
4. Tambahkan **Volume** untuk persistent storage:
   - Klik service → **"Settings"** → **"Volumes"**
   - Tambah volume dengan mount path: `/app/public/uploads`

## 💻 Instalasi Lokal

### 1. Clone Repository

```bash
git clone https://github.com/username/paas.git
cd paas
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi Environment Variables

Copy file `.env.example` menjadi `.env`:

```bash
copy .env.example .env    # Windows
# atau
cp .env.example .env      # Linux/Mac
```

Edit file `.env` dan masukkan `DATABASE_URL` dari Railway:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:password@hostname.railway.app:5432/railway

# Storage Configuration
STORAGE_PATH=./public/uploads

# Application Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Inisialisasi Database

Jalankan aplikasi dan database akan otomatis ter-setup:

```bash
npm run dev
```

Atau manual via API:

```bash
# Buka browser dan akses:
http://localhost:3000/api/init
```

### 5. Akses Aplikasi

Buka browser dan akses: [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Project

```
paas/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── init/
│   │   │   │   └── route.js          # API inisialisasi database
│   │   │   └── users/
│   │   │       └── route.js          # API CRUD users
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js                   # Halaman utama
│   ├── components/
│   │   ├── UserForm.js               # Form input user
│   │   └── UserList.js               # List tampilan user
│   └── lib/
│       └── db.js                     # Database configuration
├── public/
│   └── uploads/                      # Folder untuk file upload
│       └── .gitkeep
├── .env                              # Environment variables (local)
├── .env.example                      # Template environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🗄️ Database Schema

### Table: users

| Column         | Type         | Description              |
|----------------|--------------|--------------------------|
| id             | SERIAL       | Primary key              |
| name           | VARCHAR(255) | Nama pengguna            |
| email          | VARCHAR(255) | Email (unique)           |
| profile_photo  | VARCHAR(500) | Path foto profil         |
| created_at     | TIMESTAMP    | Waktu dibuat             |
| updated_at     | TIMESTAMP    | Waktu diupdate           |

## 🔌 API Endpoints

### 1. Initialize Database
```
GET /api/init
```
Membuat tabel database jika belum ada.

**Response:**
```json
{
  "success": true,
  "message": "Database initialized successfully"
}
```

### 2. Get All Users
```
GET /api/users
```
Mengambil semua data pengguna.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "profile_photo": "/uploads/profile-123456.jpg",
      "created_at": "2025-01-01T10:00:00.000Z"
    }
  ]
}
```

### 3. Create User
```
POST /api/users
Content-Type: multipart/form-data
```

**Body (Form Data):**
- `name` (required): Nama pengguna
- `email` (required): Email pengguna
- `profilePhoto` (optional): File foto profil

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "profile_photo": "/uploads/profile-123456.jpg"
  }
}
```

### 4. Delete User
```
DELETE /api/users?id=1
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

## 🚢 Deploy ke Railway

### Deploy Aplikasi Next.js

1. Push kode ke GitHub repository
2. Di Railway dashboard, klik **"New"** → **"GitHub Repo"**
3. Pilih repository Anda
4. Railway akan otomatis detect Next.js project

### Konfigurasi Environment Variables di Railway

1. Klik service aplikasi Next.js Anda
2. Pilih tab **"Variables"**
3. Tambahkan variabel berikut:

```env
DATABASE_URL=${{Postgres.DATABASE_URL}}
STORAGE_PATH=./public/uploads
NEXT_PUBLIC_API_URL=https://your-app.railway.app
```

**Note:** `${{Postgres.DATABASE_URL}}` akan otomatis mengambil DATABASE_URL dari service PostgreSQL yang sudah dibuat.

### Setup Persistent Storage

1. Klik service aplikasi → **"Settings"** → **"Volumes"**
2. Klik **"New Volume"**
3. Set mount path: `/app/public/uploads`
4. Klik **"Add"**

### Deploy

Railway akan otomatis build dan deploy aplikasi Anda. Setelah selesai, aplikasi dapat diakses via URL yang diberikan Railway.

## 📝 Cara Penggunaan

### Menambah User Baru

1. Isi form dengan nama dan email
2. (Opsional) Upload foto profil
3. Klik tombol **"Add User"**
4. User baru akan muncul di daftar

### Menghapus User

1. Klik tombol **"Delete"** pada user yang ingin dihapus
2. Konfirmasi penghapusan
3. User akan dihapus dari database

## 🔒 Keamanan

- ✅ Environment variables untuk sensitive data
- ✅ SQL injection protection via parameterized queries
- ✅ File upload validation (image only)
- ✅ Unique email constraint
- ✅ SSL/TLS untuk production database

## 🐛 Troubleshooting

### Error: "Failed to connect to database"

**Solusi:**
1. Pastikan `DATABASE_URL` di `.env` sudah benar
2. Cek koneksi internet Anda
3. Pastikan PostgreSQL service di Railway masih aktif
4. Verifikasi format DATABASE_URL: `postgresql://username:password@host:port/database`

### Error: "Email already exists"

**Solusi:**
- Email harus unik. Gunakan email yang berbeda atau hapus user dengan email yang sama terlebih dahulu.

### File Upload Tidak Tersimpan

**Solusi (Production):**
1. Pastikan volume sudah ditambahkan di Railway
2. Cek permission folder `public/uploads`
3. Untuk Vercel, pertimbangkan menggunakan cloud storage seperti AWS S3 atau Cloudinary

### Database Table Tidak Terbuat

**Solusi:**
1. Akses `/api/init` untuk membuat tabel secara manual
2. Atau restart aplikasi untuk trigger auto-initialization

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Railway Documentation](https://docs.railway.app)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 📄 License

MIT License - Silakan digunakan untuk keperluan belajar dan development.

## 👥 Author

Dibuat untuk studi kasus PaaS - Cloud Development

---

**Happy Coding! 🚀**
