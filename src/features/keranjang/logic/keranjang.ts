import type { Makanan } from '@/features/katalog/data/makanan';

/** Satu baris keranjang: makanan + jumlah pesanan. */
export type ItemKeranjang = {
  makanan: Makanan;
  jumlah: number;
};

export function subtotalItem(item: ItemKeranjang): number {
  return item.makanan.harga * item.jumlah;
}

export function totalKeranjang(items: ItemKeranjang[]): number {
  return items.reduce((total, item) => total + subtotalItem(item), 0);
}

export function totalJumlahItem(items: ItemKeranjang[]): number {
  return items.reduce((total, item) => total + item.jumlah, 0);
}

/** Biaya layanan tetap 5% dari subtotal, dibulatkan ke rupiah terdekat. */
export function biayaLayanan(subtotal: number): number {
  return Math.round(subtotal * 0.05);
}

export function totalPesanan(items: ItemKeranjang[]): number {
  const subtotal = totalKeranjang(items);
  return subtotal + biayaLayanan(subtotal);
}

/**
 * Menambahkan makanan ke keranjang. Bila makanan sudah ada, jumlahnya
 * ditambah satu (bukan diduplikasi sebagai baris baru).
 */
export function tambahItem(items: ItemKeranjang[], makanan: Makanan): ItemKeranjang[] {
  const sudahAda = items.find((item) => item.makanan.id === makanan.id);

  if (sudahAda) {
    return items.map((item) =>
      item.makanan.id === makanan.id ? { ...item, jumlah: item.jumlah + 1 } : item,
    );
  }

  return [...items, { makanan, jumlah: 1 }];
}

/** Mengubah jumlah satu item. Jumlah minimum 1; gunakan hapusItem untuk membuang. */
export function ubahJumlah(items: ItemKeranjang[], id: string, selisih: number): ItemKeranjang[] {
  return items.map((item) =>
    item.makanan.id === id ? { ...item, jumlah: Math.max(1, item.jumlah + selisih) } : item,
  );
}

export function hapusItem(items: ItemKeranjang[], id: string): ItemKeranjang[] {
  return items.filter((item) => item.makanan.id !== id);
}

/** Nomor pesanan simulasi, contoh: RN-7K3D9A */
export function buatNomorPesanan(): string {
  const acak = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `RN-${acak}`;
}
