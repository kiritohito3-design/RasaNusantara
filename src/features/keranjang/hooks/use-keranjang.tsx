import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Makanan } from '@/features/katalog/data/makanan';
import {
  hapusItem,
  tambahItem,
  totalJumlahItem,
  totalKeranjang,
  ubahJumlah,
  type ItemKeranjang,
} from '../logic/keranjang';

type KeranjangContextValue = {
  items: ItemKeranjang[];
  jumlahItem: number;
  subtotal: number;
  tambah: (makanan: Makanan) => void;
  kurangi: (id: string) => void;
  hapus: (id: string) => void;
  kosongkan: () => void;
  jumlahUntuk: (id: string) => number;
};

const KeranjangContext = createContext<KeranjangContextValue | null>(null);

/**
 * Provider state keranjang. Ditaruh di root layout (_layout.tsx) supaya
 * semua halaman (tab maupun stack) memakai state yang sama.
 * Catatan: state hanya di memori — hilang saat aplikasi ditutup (simulasi).
 */
export function KeranjangProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemKeranjang[]>([]);

  const value = useMemo<KeranjangContextValue>(
    () => ({
      items,
      jumlahItem: totalJumlahItem(items),
      subtotal: totalKeranjang(items),
      tambah: (makanan) => setItems((sebelumnya) => tambahItem(sebelumnya, makanan)),
      kurangi: (id) => setItems((sebelumnya) => ubahJumlah(sebelumnya, id, -1)),
      hapus: (id) => setItems((sebelumnya) => hapusItem(sebelumnya, id)),
      kosongkan: () => setItems([]),
      jumlahUntuk: (id) => items.find((item) => item.makanan.id === id)?.jumlah ?? 0,
    }),
    [items],
  );

  return <KeranjangContext.Provider value={value}>{children}</KeranjangContext.Provider>;
}

export function useKeranjang(): KeranjangContextValue {
  const context = useContext(KeranjangContext);

  if (!context) {
    throw new Error('useKeranjang() harus dipakai di dalam <KeranjangProvider>');
  }

  return context;
}
