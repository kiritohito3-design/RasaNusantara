import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { KeranjangProvider } from '@/features/keranjang/hooks/use-keranjang';
import { colors } from '@/theme/tokens';

/**
 * Root layout — pembungkus seluruh rute aplikasi.
 *
 * Struktur navigasi (nested):
 *   Stack (root)
 *   ├── (tabs)/        -> Bottom Tab: Beranda, Katalog, Keranjang, Profil
 *   ├── detail/[id]    -> Detail makanan (parameter: id)
 *   ├── checkout       -> Ringkasan & simulasi checkout
 *   └── konfirmasi     -> Pesanan berhasil dibuat
 *
 * Tab berada di dalam Stack sehingga halaman detail/checkout tampil
 * menutupi tab bar (Stack > Tab), sesuai ketentuan nested navigation.
 */
export default function RootLayout() {
  return (
    <KeranjangProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="detail/[id]" options={{ title: 'Detail Makanan' }} />
        <Stack.Screen name="checkout" options={{ title: 'Konfirmasi Pesanan' }} />
        <Stack.Screen
          name="konfirmasi"
          options={{ title: 'Pesanan Berhasil', headerBackVisible: false, gestureEnabled: false }}
        />
      </Stack>
    </KeranjangProvider>
  );
}
