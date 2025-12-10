const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categories = [
  { name: 'Rumah', description: 'Properti residensial untuk tempat tinggal' },
  { name: 'Apartemen', description: 'Unit hunian bertingkat' },
  { name: 'Villa', description: 'Properti mewah dengan fasilitas lengkap' },
  { name: 'Tanah', description: 'Lahan kosong untuk investasi' },
  { name: 'Ruko', description: 'Rumah toko untuk bisnis' }
];

const properties = [
  { title: 'Rumah Modern Minimalis', description: 'Rumah dengan desain modern dan lokasi strategis', price: 1500000000, address: 'Jl. Merdeka No. 10', city: 'Jakarta', bedrooms: 3, bathrooms: 2, area: 120, status: 'AVAILABLE', categoryId: 1 },
  { title: 'Apartemen City View', description: 'Apartemen dengan pemandangan kota', price: 850000000, address: 'Jl. Sudirman No. 45', city: 'Jakarta', bedrooms: 2, bathrooms: 1, area: 65, status: 'AVAILABLE', categoryId: 2 },
  { title: 'Villa Pantai Bali', description: 'Villa eksklusif di pinggir pantai', price: 5000000000, address: 'Jl. Pantai Kuta', city: 'Bali', bedrooms: 5, bathrooms: 4, area: 300, status: 'AVAILABLE', categoryId: 3 },
  { title: 'Tanah Kavling Siap Bangun', description: 'Tanah strategis untuk investasi', price: 500000000, address: 'Jl. Raya Bogor KM 20', city: 'Bogor', bedrooms: 0, bathrooms: 0, area: 200, status: 'AVAILABLE', categoryId: 4 },
  { title: 'Ruko 3 Lantai', description: 'Ruko untuk usaha di lokasi ramai', price: 2500000000, address: 'Jl. Gatot Subroto No. 88', city: 'Bandung', bedrooms: 1, bathrooms: 2, area: 150, status: 'AVAILABLE', categoryId: 5 },
  { title: 'Rumah Klasik Eropa', description: 'Rumah dengan arsitektur klasik Eropa', price: 3200000000, address: 'Jl. Boulevard No. 15', city: 'Surabaya', bedrooms: 4, bathrooms: 3, area: 250, status: 'AVAILABLE', categoryId: 1 },
  { title: 'Apartemen Studio Modern', description: 'Studio apartment untuk profesional muda', price: 450000000, address: 'Jl. TB Simatupang', city: 'Jakarta', bedrooms: 1, bathrooms: 1, area: 35, status: 'SOLD', categoryId: 2 },
  { title: 'Villa Pegunungan Cisarua', description: 'Villa sejuk di kawasan pegunungan', price: 2800000000, address: 'Jl. Raya Puncak', city: 'Bogor', bedrooms: 4, bathrooms: 3, area: 200, status: 'RENTED', categoryId: 3 },
  { title: 'Tanah Industri', description: 'Lahan luas untuk kawasan industri', price: 15000000000, address: 'Jl. Raya Serang KM 45', city: 'Tangerang', bedrooms: 0, bathrooms: 0, area: 5000, status: 'AVAILABLE', categoryId: 4 },
  { title: 'Ruko Corner Strategis', description: 'Ruko hook di persimpangan ramai', price: 4500000000, address: 'Jl. Ahmad Yani No. 100', city: 'Semarang', bedrooms: 2, bathrooms: 3, area: 200, status: 'PENDING', categoryId: 5 },
  { title: 'Rumah Cluster Eksklusif', description: 'Rumah dalam cluster dengan keamanan 24 jam', price: 1800000000, address: 'Jl. Anggrek Residence', city: 'Bekasi', bedrooms: 3, bathrooms: 2, area: 140, status: 'AVAILABLE', categoryId: 1 },
  { title: 'Apartemen Furnished Lengkap', description: 'Apartemen siap huni dengan furniture', price: 950000000, address: 'Jl. Kuningan No. 20', city: 'Jakarta', bedrooms: 2, bathrooms: 2, area: 70, status: 'AVAILABLE', categoryId: 2 },
  { title: 'Villa Resort Style', description: 'Villa bergaya resort dengan kolam renang', price: 6500000000, address: 'Jl. Sunset Road', city: 'Bali', bedrooms: 6, bathrooms: 5, area: 400, status: 'AVAILABLE', categoryId: 3 },
  { title: 'Tanah Perkebunan', description: 'Lahan perkebunan produktif', price: 3000000000, address: 'Jl. Raya Cianjur', city: 'Cianjur', bedrooms: 0, bathrooms: 0, area: 10000, status: 'AVAILABLE', categoryId: 4 },
  { title: 'Ruko Food Court', description: 'Ruko cocok untuk restoran dan cafe', price: 3500000000, address: 'Jl. Veteran No. 55', city: 'Yogyakarta', bedrooms: 1, bathrooms: 2, area: 180, status: 'AVAILABLE', categoryId: 5 },
  { title: 'Rumah Tropis Asri', description: 'Rumah dengan taman luas dan suasana asri', price: 2200000000, address: 'Jl. Flamboyan', city: 'Malang', bedrooms: 4, bathrooms: 3, area: 180, status: 'AVAILABLE', categoryId: 1 },
  { title: 'Apartemen Smart Home', description: 'Apartemen dengan teknologi smart home', price: 1200000000, address: 'Jl. Casablanca', city: 'Jakarta', bedrooms: 2, bathrooms: 2, area: 75, status: 'SOLD', categoryId: 2 },
  { title: 'Villa Private Pool', description: 'Villa pribadi dengan kolam renang indoor', price: 4200000000, address: 'Jl. Ubud Raya', city: 'Bali', bedrooms: 4, bathrooms: 4, area: 280, status: 'AVAILABLE', categoryId: 3 },
  { title: 'Tanah Komersial', description: 'Lahan strategis untuk pembangunan komersial', price: 8000000000, address: 'Jl. Bypass Ngurah Rai', city: 'Bali', bedrooms: 0, bathrooms: 0, area: 1500, status: 'PENDING', categoryId: 4 },
  { title: 'Ruko Office Space', description: 'Ruko modern untuk kantor', price: 5000000000, address: 'Jl. HR Rasuna Said', city: 'Jakarta', bedrooms: 2, bathrooms: 4, area: 250, status: 'AVAILABLE', categoryId: 5 }
];

async function main() {
  console.log('🌱 Starting seed...');

  await prisma.propertyImage.deleteMany();
  await prisma.property.deleteMany();
  await prisma.category.deleteMany();

  console.log('🗑️  Cleared existing data');

  for (const category of categories) {
    await prisma.category.create({ data: category });
  }
  console.log('✅ Seeded categories');

  for (const property of properties) {
    await prisma.property.create({ data: property });
  }
  console.log('✅ Seeded 20 properties');

  console.log('🎉 Seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });