import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon } from '@/components/ikon';
import { Harga, Lencana, TombolIkon, TombolUtama } from '@/components/tombol';
import { getMakananById, getMakananByKategori } from '@/features/katalog/data/makanan';
import { formatRupiah } from '@/features/katalog/logic/format';
import { KartuMakanan } from '@/features/katalog/ui/kartu-makanan';
import { useKeranjang } from '@/features/keranjang/hooks/use-keranjang';
import { colors, radius, spacing, typography } from '@/theme/tokens';

/**
 * Halaman Detail Makanan (stack, di luar tab).
 * Menerima parameter `id` dari halaman katalog / beranda lewat
 * router.push({ pathname: '/detail/[id]', params: { id } }).
 */
export default function DetailMakananScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tambah, kurangi, hapus, jumlahUntuk } = useKeranjang();

  const makanan = getMakananById(id);

  if (!makanan) {
    return (
      <View style={styles.tidakAda}>
        <Ikon nama="info" size={32} warna={colors.textMuted} />
        <Text style={styles.tidakAdaJudul}>Makanan tidak ditemukan</Text>
        <Text style={styles.tidakAdaTeks}>
          ID &quot;{id ?? '-'}&quot; tidak ada di katalog. Silakan pilih menu lain.
        </Text>
        <TombolUtama label="Kembali ke Katalog" ikon="katalog" onPress={() => router.replace('/katalog')} />
      </View>
    );
  }

  const jumlahDiKeranjang = jumlahUntuk(makanan.id);

  const menuSerupa = getMakananByKategori(makanan.kategori)
    .filter((item) => item.id !== makanan.id)
    .slice(0, 2);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View>
          <Image source={{ uri: makanan.gambar }} style={styles.gambarHero} contentFit="cover" />
        </View>

        <View style={styles.konten}>
          <View style={styles.barisLencana}>
            <Lencana teks={makanan.kategori} />
            {makanan.label ? <Lencana teks={makanan.label} warnaLatar={colors.text} warnaTeks={colors.surface} /> : null}
          </View>

          <Text style={styles.nama}>{makanan.nama}</Text>

          <View style={styles.barisMeta}>
            <View style={styles.metaItem}>
              <Text style={styles.bintang}>★</Text>
              <Text style={styles.metaTeks}>{makanan.rating.toFixed(1)}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ikon nama="waktu" size={13} warna={colors.textSecondary} />
              <Text style={styles.metaTeks}>{makanan.waktuSiap} menit</Text>
            </View>
            <View style={styles.metaItem}>
              <Ikon nama="lokasi" size={13} warna={colors.textSecondary} />
              <Text style={styles.metaTeks}>Dine-in / Take away</Text>
            </View>
          </View>

          <Harga nilai={makanan.harga} besar />

          <View style={styles.kartuDeskripsi}>
            <Text style={styles.judulSeksi}>Deskripsi</Text>
            <Text style={styles.deskripsi}>{makanan.deskripsi}</Text>
          </View>

          <View style={styles.kartuInfo}>
            <View style={styles.barisInfo}>
              <Text style={styles.infoLabel}>ID Makanan</Text>
              <Text style={styles.infoNilai}>{makanan.id}</Text>
            </View>
            <View style={styles.garis} />
            <View style={styles.barisInfo}>
              <Text style={styles.infoLabel}>Harga satuan</Text>
              <Text style={styles.infoNilai}>{formatRupiah(makanan.harga)}</Text>
            </View>
            <View style={styles.garis} />
            <View style={styles.barisInfo}>
              <Text style={styles.infoLabel}>Di keranjang</Text>
              <Text style={styles.infoNilai}>{jumlahDiKeranjang} porsi</Text>
            </View>
          </View>

          {menuSerupa.length > 0 ? (
            <View style={styles.seksiSerupa}>
              <Text style={styles.judulSeksi}>Menu serupa</Text>
              <View style={styles.barisSerupa}>
                {menuSerupa.map((item) => (
                  <KartuMakanan key={item.id} makanan={item} />
                ))}
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* ---------- Aksi bawah ---------- */}
      <View style={[styles.barisAksi, { paddingBottom: insets.bottom + spacing.md }]}>
        {jumlahDiKeranjang > 0 ? (
          <View style={styles.pengaturJumlah}>
            <TombolIkon
              ikon="kurang"
              label="Kurangi jumlah"
              onPress={() => (jumlahDiKeranjang > 1 ? kurangi(makanan.id) : hapus(makanan.id))}
            />
            <Text style={styles.jumlahTeks}>{jumlahDiKeranjang}</Text>
            <TombolIkon ikon="tambah" label="Tambah jumlah" onPress={() => tambah(makanan)} />
          </View>
        ) : null}

        <View style={{ flex: 1 }}>
          <TombolUtama
            testID="tambah-keranjang"
            label={jumlahDiKeranjang > 0 ? 'Tambah lagi ke keranjang' : 'Tambah ke Keranjang'}
            ikon="keranjang"
            onPress={() => tambah(makanan)}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gambarHero: {
    width: '100%',
    height: 260,
  },
  konten: {
    padding: spacing.lg,
    marginTop: -spacing.xl,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    gap: spacing.sm,
  },
  barisLencana: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  nama: {
    ...typography.display,
    fontSize: 26,
    color: colors.text,
    marginTop: spacing.xs,
  },
  barisMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    marginVertical: spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bintang: {
    fontSize: 13,
    color: colors.warning,
  },
  metaTeks: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  kartuDeskripsi: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  judulSeksi: {
    ...typography.subtitle,
    color: colors.text,
  },
  deskripsi: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  kartuInfo: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  barisInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  infoNilai: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
  },
  garis: {
    height: 1,
    backgroundColor: colors.border,
  },
  seksiSerupa: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  barisSerupa: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  barisAksi: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  pengaturJumlah: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  jumlahTeks: {
    ...typography.subtitle,
    color: colors.text,
  },
  tidakAda: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  tidakAdaJudul: {
    ...typography.title,
    color: colors.text,
  },
  tidakAdaTeks: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});
