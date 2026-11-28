import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon } from '@/components/ikon';
import { TombolUtama } from '@/components/tombol';
import { colors, radius, spacing, typography } from '@/theme/tokens';

/**
 * Halaman Konfirmasi Pesanan (stack).
 * Menerima parameter `nomor` dari halaman checkout.
 * Tombol "Pesan lagi" memakai router.replace ke beranda agar halaman ini
 * tidak tersisa di riwayat navigasi.
 */
export default function KonfirmasiScreen() {
  const { nomor } = useLocalSearchParams<{ nomor?: string }>();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={[styles.isi, { paddingBottom: insets.bottom + spacing.xl }]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.blok}>
        <View style={styles.ikonSukses}>
          <Ikon nama="ceklis" size={44} warna={colors.secondary} />
        </View>

        <Text style={styles.judul}>Pesanan Berhasil Dibuat!</Text>
        <Text style={styles.deskripsi}>
          Terima kasih sudah memesan di Rasa Nusantara. Pesananmu sedang disiapkan oleh dapur kami.
        </Text>

        <View style={styles.kartuNomor}>
          <Text style={styles.labelNomor}>Nomor Pesanan</Text>
          <Text style={styles.nilaiNomor}>{nomor ?? '-'}</Text>
        </View>

        <View style={styles.kartuInfo}>
          <View style={styles.barisInfo}>
            <Ikon nama="waktu" size={14} warna={colors.textSecondary} />
            <Text style={styles.infoTeks}>Estimasi siap ± 20 menit</Text>
          </View>
          <View style={styles.barisInfo}>
            <Ikon nama="lokasi" size={14} warna={colors.textSecondary} />
            <Text style={styles.infoTeks}>Ambil pesanan di kasir Rasa Nusantara</Text>
          </View>
          <View style={styles.barisInfo}>
            <Ikon nama="info" size={14} warna={colors.textSecondary} />
            <Text style={styles.infoTeks}>Simpan nomor pesanan untuk menunjukkan ke kasir</Text>
          </View>
        </View>

        <View style={styles.barisTombol}>
          <TombolUtama
            label="Pesan Lagi"
            ikon="katalog"
            onPress={() => router.replace('/katalog')}
          />
          <TombolUtama
            label="Kembali ke Beranda"
            varian="sekunder"
            onPress={() => router.replace('/')}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: colors.background,
  },
  isi: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
  blok: {
    width: '100%',
    maxWidth: 460,
    alignItems: 'center',
    gap: spacing.md,
  },
  ikonSukses: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.secondarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  judul: {
    ...typography.display,
    fontSize: 24,
    color: colors.text,
    textAlign: 'center',
  },
  deskripsi: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 21,
  },
  kartuNomor: {
    width: '100%',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
    marginTop: spacing.sm,
    gap: 4,
  },
  labelNomor: {
    ...typography.caption,
    color: colors.primaryDark,
  },
  nilaiNomor: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 2,
    color: colors.primaryDark,
  },
  kartuInfo: {
    width: '100%',
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  barisInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoTeks: {
    ...typography.caption,
    color: colors.textSecondary,
    flex: 1,
  },
  barisTombol: {
    width: '100%',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
});
