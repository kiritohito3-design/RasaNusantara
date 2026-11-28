import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon } from '@/components/ikon';
import { TombolUtama } from '@/components/tombol';
import { useKeranjang } from '@/features/keranjang/hooks/use-keranjang';
import { biayaLayanan, buatNomorPesanan, subtotalItem } from '@/features/keranjang/logic/keranjang';
import { formatRupiah } from '@/features/katalog/logic/format';
import { colors, radius, shadow, spacing, typography } from '@/theme/tokens';

/**
 * Halaman Simulasi Checkout (stack).
 * Menampilkan ringkasan pesanan + total, lalu tombol checkout.
 * Setelah checkout, nomor pesanan dikirim ke halaman konfirmasi
 * dan keranjang dikosongkan.
 */
export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { items, subtotal, jumlahItem, kosongkan } = useKeranjang();

  const layanan = biayaLayanan(subtotal);
  const total = subtotal + layanan;

  const prosesCheckout = () => {
    const nomorPesanan = buatNomorPesanan();
    kosongkan();
    router.replace({ pathname: '/konfirmasi', params: { nomor: nomorPesanan } });
  };

  if (items.length === 0) {
    return (
      <View style={styles.kosong}>
        <Ikon nama="keranjang" size={30} warna={colors.textMuted} />
        <Text style={styles.kosongJudul}>Tidak ada pesanan</Text>
        <Text style={styles.kosongTeks}>
          Keranjang kosong, jadi checkout tidak bisa diproses.
        </Text>
        <TombolUtama label="Kembali ke Katalog" ikon="katalog" onPress={() => router.replace('/katalog')} />
      </View>
    );
  }

  return (
    <View style={styles.layar}>
      <ScrollView contentContainerStyle={styles.isi} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.judul}>Ringkasan Pesanan</Text>
          <Text style={styles.subJudul}>{jumlahItem} item • pesanan simulasi</Text>
        </View>

        {/* ---------- Daftar item ---------- */}
        <View style={styles.kartu}>
          {items.map((item, index) => (
            <View key={item.makanan.id}>
              {index > 0 ? <View style={styles.garis} /> : null}
              <View style={styles.barisItem}>
                <View style={styles.barisItemKiri}>
                  <View style={styles.pilJumlah}>
                    <Text style={styles.pilJumlahTeks}>{item.jumlah}x</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.namaItem} numberOfLines={1}>
                      {item.makanan.nama}
                    </Text>
                    <Text style={styles.detailItem}>
                      {formatRupiah(item.makanan.harga)} × {item.jumlah}
                    </Text>
                  </View>
                </View>
                <Text style={styles.subtotalItem}>{formatRupiah(subtotalItem(item))}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ---------- Metode ---------- */}
        <View style={styles.kartu}>
          <Text style={styles.judulKartu}>Detail Pesanan</Text>
          <View style={styles.barisMeta}>
            <Text style={styles.metaLabel}>Tipe pesanan</Text>
            <Text style={styles.metaNilai}>Ambil di tempat</Text>
          </View>
          <View style={styles.barisMeta}>
            <Text style={styles.metaLabel}>Metode pembayaran</Text>
            <Text style={styles.metaNilai}>Tunai (simulasi)</Text>
          </View>
          <View style={styles.barisMeta}>
            <Text style={styles.metaLabel}>Waktu pengambilan</Text>
            <Text style={styles.metaNilai}>± 20 menit</Text>
          </View>
        </View>

        {/* ---------- Total ---------- */}
        <View style={styles.kartu}>
          <View style={styles.barisBiaya}>
            <Text style={styles.metaLabel}>Subtotal</Text>
            <Text style={styles.metaNilai}>{formatRupiah(subtotal)}</Text>
          </View>
          <View style={styles.barisBiaya}>
            <Text style={styles.metaLabel}>Biaya layanan (5%)</Text>
            <Text style={styles.metaNilai}>{formatRupiah(layanan)}</Text>
          </View>
          <View style={styles.garis} />
          <View style={styles.barisTotal}>
            <Text style={styles.totalLabel}>Total Bayar</Text>
            <Text style={styles.totalNilai}>{formatRupiah(total)}</Text>
          </View>
        </View>

        <Text style={styles.catatan}>
          Ini adalah simulasi. Menekan tombol checkout tidak memproses pembayaran sungguhan.
        </Text>
      </ScrollView>

      <View style={[styles.barisAksi, { paddingBottom: insets.bottom + spacing.md }]}>
        <TombolUtama testID="checkout" label={`Checkout • ${formatRupiah(total)}`} onPress={prosesCheckout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: colors.background,
  },
  isi: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: 120,
  },
  header: {
    gap: 2,
    marginBottom: spacing.xs,
  },
  judul: {
    ...typography.display,
    fontSize: 22,
    color: colors.text,
  },
  subJudul: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  kartu: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    ...shadow.card,
  },
  judulKartu: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  barisItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  barisItemKiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  pilJumlah: {
    minWidth: 30,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
  },
  pilJumlahTeks: {
    ...typography.caption,
    fontWeight: '800',
    color: colors.primaryDark,
  },
  namaItem: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  detailItem: {
    fontSize: 11,
    color: colors.textMuted,
  },
  subtotalItem: {
    ...typography.body,
    fontWeight: '700',
    color: colors.text,
  },
  garis: {
    height: 1,
    backgroundColor: colors.border,
  },
  barisMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  metaLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  metaNilai: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  barisBiaya: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  barisTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  totalLabel: {
    ...typography.subtitle,
    color: colors.text,
  },
  totalNilai: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  catatan: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  barisAksi: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  kosong: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  kosongJudul: {
    ...typography.title,
    color: colors.text,
  },
  kosongTeks: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});
