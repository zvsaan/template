/** Katalog produk dummy — dipakai POS, Produk, Inventori, dan Pesanan. */

export type Produk = {
  id: string;
  sku: string;
  nama: string;
  kategori: string;
  harga: number;
  /** Harga pokok, untuk menghitung margin */
  hpp: number;
  stok: number;
  stokMinimum: number;
  satuan: string;
  aktif: boolean;
};

export const kategoriProduk = ["Elektronik", "Pakaian", "Rumah Tangga", "Kecantikan", "Olahraga", "Makanan & Minuman"];

export const produk: Produk[] = [
  { id: "prd-01", sku: "ELK-001", nama: "Laptop ProBook 14\"", kategori: "Elektronik", harga: 12_499_000, hpp: 10_800_000, stok: 14, stokMinimum: 5, satuan: "unit", aktif: true },
  { id: "prd-02", sku: "ELK-002", nama: "Smartwatch Active 2", kategori: "Elektronik", harga: 2_199_000, hpp: 1_650_000, stok: 32, stokMinimum: 10, satuan: "unit", aktif: true },
  { id: "prd-03", sku: "ELK-003", nama: "Earbuds Wireless Pro", kategori: "Elektronik", harga: 1_299_000, hpp: 890_000, stok: 4, stokMinimum: 10, satuan: "unit", aktif: true },
  { id: "prd-04", sku: "ELK-004", nama: "Power Bank 20.000mAh", kategori: "Elektronik", harga: 349_000, hpp: 215_000, stok: 58, stokMinimum: 15, satuan: "unit", aktif: true },
  { id: "prd-05", sku: "PKN-001", nama: "Kemeja Linen Pria", kategori: "Pakaian", harga: 249_000, hpp: 140_000, stok: 41, stokMinimum: 12, satuan: "pcs", aktif: true },
  { id: "prd-06", sku: "PKN-002", nama: "Jaket Denim Unisex", kategori: "Pakaian", harga: 489_000, hpp: 290_000, stok: 7, stokMinimum: 8, satuan: "pcs", aktif: true },
  { id: "prd-07", sku: "PKN-003", nama: "Kaos Basic Katun", kategori: "Pakaian", harga: 99_000, hpp: 48_000, stok: 120, stokMinimum: 30, satuan: "pcs", aktif: true },
  { id: "prd-08", sku: "RMT-001", nama: "Rice Cooker Digital 1.8L", kategori: "Rumah Tangga", harga: 1_150_000, hpp: 820_000, stok: 18, stokMinimum: 6, satuan: "unit", aktif: true },
  { id: "prd-09", sku: "RMT-002", nama: "Set Panci Anti Lengket", kategori: "Rumah Tangga", harga: 675_000, hpp: 430_000, stok: 0, stokMinimum: 5, satuan: "set", aktif: true },
  { id: "prd-10", sku: "KCN-001", nama: "Serum Vitamin C 30ml", kategori: "Kecantikan", harga: 189_000, hpp: 95_000, stok: 76, stokMinimum: 20, satuan: "botol", aktif: true },
  { id: "prd-11", sku: "KCN-002", nama: "Sunscreen SPF 50", kategori: "Kecantikan", harga: 129_000, hpp: 66_000, stok: 9, stokMinimum: 20, satuan: "botol", aktif: true },
  { id: "prd-12", sku: "OLR-001", nama: "Sepatu Lari Swift", kategori: "Olahraga", harga: 1_250_000, hpp: 780_000, stok: 23, stokMinimum: 8, satuan: "pasang", aktif: true },
  { id: "prd-13", sku: "OLR-002", nama: "Matras Yoga 8mm", kategori: "Olahraga", harga: 199_000, hpp: 105_000, stok: 35, stokMinimum: 10, satuan: "pcs", aktif: true },
  { id: "prd-14", sku: "MKN-001", nama: "Kopi Arabika 250g", kategori: "Makanan & Minuman", harga: 95_000, hpp: 52_000, stok: 64, stokMinimum: 25, satuan: "pak", aktif: true },
  { id: "prd-15", sku: "MKN-002", nama: "Teh Hijau Premium", kategori: "Makanan & Minuman", harga: 65_000, hpp: 31_000, stok: 3, stokMinimum: 20, satuan: "kotak", aktif: true },
  { id: "prd-16", sku: "MKN-003", nama: "Madu Hutan 500ml", kategori: "Makanan & Minuman", harga: 145_000, hpp: 88_000, stok: 27, stokMinimum: 10, satuan: "botol", aktif: false },
];

export const produkById = (id: string) => produk.find((p) => p.id === id);

export type StatusStok = "Aman" | "Menipis" | "Habis";

export const statusStok = (p: Produk): StatusStok =>
  p.stok === 0 ? "Habis" : p.stok < p.stokMinimum ? "Menipis" : "Aman";
