# API Products — NestJS + MongoDB Atlas + Mongoose

Implementasi Tugas 8 Praktikum Pemrograman Web (MP-PW-08).

## 1. Struktur Folder

```
src/
├── app.module.ts
├── main.ts
├── common/
│   └── filters/
│       └── http-exception.filter.ts
└── products/
    ├── products.module.ts
    ├── products.controller.ts
    ├── products.service.ts
    ├── dto/
    │   ├── create-product.dto.ts
    │   ├── update-product.dto.ts
    │   └── search-product.dto.ts
    └── schemas/
        └── product.schema.ts
```

## 2. Setup Project dari Nol

Versi yang dipakai: Node.js v24.13.1, npm 11.9.0.

```bash
# 1. Buat proyek NestJS baru
nest new nestjs-products-api
cd nestjs-products-api

# 2. Install dependencies inti
npm install @nestjs/mongoose mongoose @nestjs/config

# 3. Install dependencies untuk validasi (best practice)
npm install class-validator class-transformer @nestjs/mapped-types

# 4. Generate module, controller, service
nest generate module products
nest generate controller products
nest generate service products
```

Setelah itu, **timpa (replace)** file-file yang di-generate dengan file-file
pada folder `src/` di paket ini (products.controller.ts, products.service.ts,
products.module.ts, dan tambahkan folder dto/ serta schemas/).

## 3. Setup MongoDB Atlas

1. Daftar/login ke https://www.mongodb.com/cloud/atlas
2. Buat Cluster baru (pilih **Free Tier / M0**)
3. Buat Database User (Database Access → Add New Database User) — catat username & password
4. Network Access → Add IP Address → `0.0.0.0/0` (akses dari mana saja, untuk keperluan development)
5. Klik **Connect** → **Connect your application** → copy connection string
6. Copy file `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` dengan connection string tadi

```bash
cp .env.example .env
```

## 4. Menjalankan Aplikasi

```bash
npm run start:dev
```

Jika berhasil, akan muncul log:
```
[Nest] LOG [NestApplication] Nest application successfully started
Application is running on: http://localhost:3000
```

Ini adalah bukti **koneksi ke MongoDB Atlas berhasil** — screenshot log ini
untuk laporan.

## 5. Endpoint API

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/products` | Menambah produk baru |
| GET | `/products` | Mendapatkan semua produk |
| GET | `/products/:id` | Mendapatkan produk berdasarkan ID |
| PUT | `/products/:id` | Mengupdate produk (partial update didukung) |
| DELETE | `/products/:id` | Menghapus produk |
| GET | `/products/search?q=keyword` | Mencari produk berdasarkan nama |

### Contoh Body — POST /products
```json
{
  "name": "Laptop ASUS ROG",
  "price": 15000000,
  "description": "Laptop gaming dengan RTX 4060",
  "category": "Electronics",
  "stock": 10
}
```
Response: `201 Created`

### Contoh Body — PUT /products/:id (partial update)
```json
{
  "price": 14500000,
  "stock": 8
}
```
Response: `200 OK`

### Contoh — GET /products/search?q=laptop
Mengembalikan semua produk yang namanya mengandung kata "laptop"
(case-insensitive).

### Contoh Error — GET /products/:id (ID tidak ditemukan)
```json
{
  "statusCode": 404,
  "timestamp": "2026-07-02T10:00:00.000Z",
  "path": "/products/64f1a2b3c4d5e6f7a8b9c0d1",
  "method": "GET",
  "message": "Product dengan ID 64f1a2b3c4d5e6f7a8b9c0d1 tidak ditemukan"
}
```

### Contoh Error — POST /products (validasi gagal, tanpa field `name`)
```json
{
  "statusCode": 400,
  "timestamp": "2026-07-02T10:00:00.000Z",
  "path": "/products",
  "method": "POST",
  "message": ["name harus berupa string", "name tidak boleh kosong"]
}
```

## 6. Testing dengan Postman — Urutan yang Disarankan

Untuk memastikan minimal 5 endpoint ter-screenshot dan hasilnya konsisten
(ID yang sama dipakai di beberapa step), ikuti urutan ini:

1. **POST /products** → catat `_id` dari response (dipakai di step berikutnya) → screenshot (status 201)
2. **GET /products** → screenshot list yang menampilkan produk baru saja dibuat (status 200)
3. **GET /products/:id** (pakai `_id` dari step 1) → screenshot detail produk (status 200)
4. **PUT /products/:id** → ubah `price` dan `stock` → screenshot hasil update (status 200)
5. **DELETE /products/:id** → screenshot pesan sukses (status 200)
6. **GET /products/:id** lagi (ID yang sudah dihapus) → screenshot error 404 → ini membuktikan error handling bekerja (nilai plus di rubrik)
7. **POST /products** tanpa field `name`/`price` → screenshot error 400 → bukti validasi bekerja
8. **GET /products/search?q=...** → screenshot hasil pencarian (fitur tambahan wajib di tugas ini)

Tips: buat Postman Collection dan gunakan variable `{{baseUrl}}` dan
`{{productId}}` agar rapi dan mudah didemokan ulang.
