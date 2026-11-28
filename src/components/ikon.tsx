import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { View } from 'react-native';

import { colors } from '@/theme/tokens';

/**
 * Peta nama ikon aplikasi -> simbol per platform.
 * Sedikit catatan pada nama ikon memakai SF Symbols (iOS); Android & web
 * memakai nama Material Symbols yang setara.
 */
const IKON = {
  beranda: { ios: 'house.fill', android: 'home', web: 'home' },
  katalog: { ios: 'fork.knife', android: 'restaurant', web: 'restaurant' },
  keranjang: { ios: 'cart.fill', android: 'shopping_cart', web: 'shopping_cart' },
  profil: { ios: 'person.crop.circle.fill', android: 'account_circle', web: 'account_circle' },
  cari: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  kembali: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
  tutup: { ios: 'xmark', android: 'close', web: 'close' },
  tambah: { ios: 'plus', android: 'add', web: 'add' },
  kurang: { ios: 'minus', android: 'remove', web: 'remove' },
  hapus: { ios: 'trash', android: 'delete', web: 'delete' },
  bintang: { ios: 'star.fill', android: 'star', web: 'star' },
  waktu: { ios: 'clock', android: 'schedule', web: 'schedule' },
  ceklis: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
  pesanan: { ios: 'bag.fill', android: 'local_mall', web: 'local_mall' },
  lokasi: { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' },
  favorit: { ios: 'heart.fill', android: 'favorite', web: 'favorite' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  notif: { ios: 'bell.fill', android: 'notifications', web: 'notifications' },
  bantuan: { ios: 'questionmark.circle', android: 'help', web: 'help' },
  panah: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
} as const;

export type NamaIkon = keyof typeof IKON;

type Props = {
  nama: NamaIkon;
  size?: number;
  warna?: string;
};

/**
 * Ikon lintas platform dengan expo-symbols.
 * `name` menerima objek { ios, android, web } sehingga iOS memakai SF Symbols
 * dan Android/web memakai Material Symbols.
 */
export function Ikon({ nama, size = 20, warna = colors.text }: Props) {
  const simbol = IKON[nama];

  return (
    <SymbolView
      name={simbol}
      size={size}
      tintColor={warna}
      resizeMode="scaleAspectFit"
      fallback={<View style={{ width: size, height: size }} />}
    />
  );
}

/** Navigasi mundur yang aman: pakai router.back(), fallback ke beranda
 *  bila halaman dibuka tanpa riwayat (mis. langsung dari URL di web). */
export function kembaliAman() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}
