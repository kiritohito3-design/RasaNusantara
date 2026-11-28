import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon } from '@/components/ikon';
import { Harga, TombolIkon, TombolUtama } from '@/components/tombol';
import { useKeranjang } from '@/features/keranjang/hooks/use-keranjang';
import { biayaLayanan, subtotalItem, type ItemKeranjang } from '@/features/keranjang/logic/keranjang';
import { formatRupiah } from '@/features/katalog/logic/format';
import { colors, radius, shadow, spacing, typography } from '@/theme/tokens';

/**
 * Halaman Keranjang (tab).
 * Menampilkan item, jumlah, subtotal per item, biaya layanan, dan total.
 * Pengguna dapat menambah/mengurangi jumlah dan menghapus item.
 */
export default function KeranjangScreen() {
  const insets = useSafeAreaInsets();
  const { items, subtotal, jumlahItem, tambah, kurangi, hapus, kosongkan } = useKeranjang();

  if (items.length === 0) {
    return (
      <View style={[styles.layar, styles.kosong, { paddingTop: insets.top + spacing.xxl }]}>
        <View style={styles.kosongIkon}>
          <Ikon nama="keranjang" size={30} warna={colors.primary} />
        </View>
        <Text style={styles.kosongJudul}>Keranjang masih kosong</Text>
        <Text style={styles.kosongTeks}>
          Yuk pilih makanan favoritmu di katalog, lalu tambahkan ke keranjang.
        </Text>
        <View style={styles.kosongTombol}>
          <TombolUtama label="Buka Katalog" ikon="katalog" onPress={() => router.push('/katalog')} />
        </View>
      </View>
    );
  }

  const layanan = biayaLayanan(subtotal);
  const total = subtotal + layanan;

  return (
    <View style={[styles.layar, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.judul}>Keranjang</Text>
          <Text style={styles.subJudul}>{jumlahItem} item siap dipesan</Text>
        </View>
        <Text
          style={styles.hapusSemua}
          accessibilityRole="button"
          onPress={kosongkan}>
          Kosongkan
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.makanan.id}
        contentContainerStyle={styles.daftar}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        renderItem={({ item }) => (
          <BarisKeranjang
            item={item}
            onTambah={() => tambah(item.makanan)}
            onKurangi={() => kurangi(item.makanan.id)}
            onHapus={() => hapus(item.makanan.id)}
          />
        )}
      />

      {/* ---------- Ringkasan biaya ---------- */}
      <View style={[styles.ringkasan, { paddingBottom: insets.bottom + spacing.md }]}>
        <BarisBiaya label="Subtotal" nilai={formatRupiah(subtotal)} />
        <BarisBiaya label="Biaya layanan (5%)" nilai={formatRupiah(layanan)} />
        <View style={styles.garis} />
        <View style={styles.barisTotal}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalNilai}>{formatRupiah(total)}</Text>
        </View>
        <TombolUtama
          label="Lanjut ke Checkout"
          ikon="pesanan"
          onPress={() => router.push('/checkout')}
        />
      </View>
    </View>
  );
}

function BarisKeranjang({
  item,
  onTambah,
  onKurangi,
  onHapus,
}: {
  item: ItemKeranjang;
  onTambah: () => void;
  onKurangi: () => void;
  onHapus: () => void;
}) {
  const { makanan, jumlah } = item;

  return (
    <View style={styles.kartu}>
      <Image source={{ uri: makanan.gambar }} style={styles.gambar} contentFit="cover" />
      <View style={styles.isiKartu}>
        <View style={styles.barisAtas}>
          <Text style={styles.nama} numberOfLines={1}>
            {makanan.nama}
          </Text>
          <TombolIkon ikon="hapus" label={`Hapus ${makanan.nama}`} onPress={onHapus} />
        </View>
        <Text style={styles.kategori}>{makanan.kategori}</Text>
        <Text style={styles.hargaSatuan}>{formatRupiah(makanan.harga)} / porsi</Text>

        <View style={styles.barisBawah}>
          <View style={styles.pengaturJumlah}>
            <TombolIkon
              ikon="kurang"
              label={`Kurangi jumlah ${makanan.nama}`}
              onPress={onKurangi}
              aktif={jumlah > 1}
              testID={`kurangi-${makanan.id}`}
            />
            <Text style={styles.jumlahTeks}>{jumlah}</Text>
            <TombolIkon
              ikon="tambah"
              label={`Tambah jumlah ${makanan.nama}`}
              onPress={onTambah}
              testID={`tambah-${makanan.id}`}
            />
          </View>
          <Harga nilai={subtotalItem(item)} />
        </View>
      </View>
    </View>
  );
}

function BarisBiaya({ label, nilai }: { label: string; nilai: string }) {
  return (
    <View style={styles.barisBiaya}>
      <Text style={styles.biayaLabel}>{label}</Text>
      <Text style={styles.biayaNilai}>{nilai}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  judul: {
    ...typography.display,
    fontSize: 24,
    color: colors.text,
  },
  subJudul: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  hapusSemua: {
    ...typography.caption,
    color: colors.danger,
    fontWeight: '700',
    paddingVertical: 4,
  },
  daftar: {
    padding: spacing.lg,
  },
  kartu: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    ...shadow.card,
  },
  gambar: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
  },
  isiKartu: {
    flex: 1,
    gap: 2,
  },
  barisAtas: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  nama: {
    ...typography.subtitle,
    color: colors.text,
    flex: 1,
  },
  kategori: {
    ...typography.caption,
    color: colors.textMuted,
  },
  hargaSatuan: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  barisBawah: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  pengaturJumlah: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  jumlahTeks: {
    ...typography.subtitle,
    color: colors.text,
    minWidth: 18,
    textAlign: 'center',
  },
  ringkasan: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
  barisBiaya: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  biayaLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  biayaNilai: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  garis: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  barisTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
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
  kosong: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  kosongIkon: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  kosongJudul: {
    ...typography.title,
    color: colors.text,
  },
  kosongTeks: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 280,
  },
  kosongTombol: {
    marginTop: spacing.lg,
    width: '100%',
  },
});
