Property Management API

API untuk manajemen properti dengan CRUD lengkap dan upload gambar.
Cara Menjalankan:

1. Install Dependencies
npm install

2. Setup Database
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js

3. Run Server
npm run dev

Server berjalan di: **http://localhost:3000**


API Endpoints

**Categories:**
- `GET /api/categories` - List kategori
- `POST /api/categories` - Buat kategori

**Properties:**
- `GET /api/properties` - List properti
- `POST /api/properties` - Buat properti (dengan upload gambar)
- `PUT /api/properties/:id` - Update properti
- `DELETE /api/properties/:id` - Hapus properti

---

Testing di Postman

Create Property dengan Upload Gambar
Method: POST
URL: http://localhost:3000/api/properties
Body: form-data

Fields (semua Text, kecuali image):
- title: Rumah Minimalis
- description: Rumah nyaman
- price: 1500000000
- address: Jl. Sudirman No. 123
- city: Jakarta
- bedrooms: 3
- bathrooms: 2
- area: 120
- categoryId: 1
- image: [pilih file]  ← Type: File