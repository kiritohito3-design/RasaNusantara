/**
 * Design tokens aplikasi "Rasa Nusantara".
 * Semua warna, radius, jarak, dan ukuran teks diambil dari sini supaya
 * tampilan konsisten di seluruh halaman.
 */

export const colors = {
  // Brand
  primary: '#E4572E',
  primaryDark: '#C2410C',
  primarySoft: '#FDE7DF',

  // Aksen sekunder (tombol sukses / status)
  secondary: '#157F3D',
  secondarySoft: '#E3F5E9',
  danger: '#D92D20',
  dangerSoft: '#FDECEA',
  warning: '#F79009',

  // Netral
  background: '#FDFBF7',
  surface: '#FFFFFF',
  surfaceMuted: '#F4F1EA',
  border: '#E8E2D6',
  text: '#1E1B16',
  textSecondary: '#6B665D',
  textMuted: '#9A948A',
  overlay: 'rgba(30, 27, 22, 0.45)',
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 26,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const typography = {
  display: { fontSize: 28, fontWeight: '800' as const, letterSpacing: -0.5 },
  title: { fontSize: 20, fontWeight: '700' as const },
  subtitle: { fontSize: 16, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '500' as const },
  price: { fontSize: 16, fontWeight: '700' as const },
} as const;

export const shadow = {
  card: {
    shadowColor: '#4A3728',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
} as const;

/** Format angka menjadi rupiah, contoh: 28000 -> "Rp28.000" */
export function formatRupiah(value: number): string {
  return 'Rp' + value.toLocaleString('id-ID');
}
