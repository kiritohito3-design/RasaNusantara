import { router } from 'expo-router';
import { Image } from 'expo-image';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon } from '@/components/ikon';
import { Harga, JudulBagian } from '@/components/tombol';
import { useKeranjang } from '@/features/keranjang/hooks/use-keranjang';
import { INISIAL_PROFIL } from '@/features/profil/data/pengguna';
import { KATEGORI, getMakananByKategori, getRekomendasi } from '@/features/katalog/data/makanan';
import { KartuMakanan } from '@/features/katalog/ui/kartu-makanan';
import { colors, radius, shadow, spacing, typography } from '@/theme/tokens';

/** Halaman Beranda: sambutan, kategori, rekomendasi, dan menu populer. */
export default function BerandaScreen() {
  const insets = useSafeAreaInsets();
  const { jumlahItem, subtotal } = useKeranjang();

  const rekomendasi = getRekomendasi();
  const sorotan = getMakananByKategori('Makanan Utama')[0];

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={[styles.isi, { paddingTop: insets.top + spacing.lg }]}>
      {/* ---------- Header ---------- */}
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.sapaan}>Selamat datang 👋</Text>
          <Text style={styles.namaAplikasi}>Rasa Nusantara</Text>
          <Text style={styles.tagline}>
            Katalog & pemesanan makanan Nusantara — pilih, pesan, dan nikmati.
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Buka profil"
          onPress={() => router.push('/profil')}
          style={styles.avatar}>
          <Text style={styles.avatarTeks}>{INISIAL_PROFIL}</Text>
        </Pressable>
      </View>

      {/* ---------- Ringkasan keranjang ---------- */}
      {jumlahItem > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Lihat keranjang"
          onPress={() => router.push('/keranjang')}
          style={styles.kartuKeranjang}>
          <View style={styles.kartuKeranjangIkon}>
            <Ikon nama="keranjang" size={18} warna={colors.surface} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.kartuKeranjangJudul}>{jumlahItem} item di keranjang</Text>
            <Text style={styles.kartuKeranjangSub}>Subtotal <Harga nilai={subtotal} /></Text>
          </View>
          <Ikon nama="panah" size={16} warna={colors.primary} />
        </Pressable>
      ) : null}

      {/* ---------- Kategori ---------- */}
      <View style={styles.seksi}>
        <JudulBagian judul="Kategori" />
        <View style={styles.barisKategori}>
          {KATEGORI.map((kategori) => (
            <Pressable
              key={kategori}
              accessibilityRole="button"
              accessibilityLabel={`Buka katalog ${kategori}`}
              onPress={() => router.push({ pathname: '/katalog', params: { kategori } })}
              style={({ pressed }) => [styles.kartuKategori, pressed && styles.ditekan]}>
              <View style={styles.kartuKategoriIkon}>
                <Ikon
                  nama={kategori === 'Minuman' ? 'favorit' : kategori === 'Snack' ? 'bintang' : 'katalog'}
                  size={18}
                  warna={colors.primary}
                />
              </View>
              <Text style={styles.kartuKategoriTeks} numberOfLines={1}>
                {kategori}
              </Text>
              <Text style={styles.kartuKategoriJumlah}>
                {getMakananByKategori(kategori).length} menu
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* ---------- Rekomendasi ---------- */}
      <View style={styles.seksi}>
        <JudulBagian
          judul="Rekomendasi untukmu"
          aksi={{ label: 'Lihat semua', onPress: () => router.push('/katalog') }}
        />
        {/* FlatList horizontal: minimal 5 rekomendasi — gunakan grid 2 baris
            supaya halaman tetap ringkas di layar ponsel. */}
        <FlatList
          data={rekomendasi}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.barisGrid}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => <KartuMakanan makanan={item} ukuranKecil />}
        />
      </View>

      {/* ---------- Sorotan ---------- */}
      {sorotan ? (
        <View style={styles.seksi}>
          <JudulBagian judul="Sorotan hari ini" />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Lihat detail ${sorotan.nama}`}
            onPress={() => router.push({ pathname: '/detail/[id]', params: { id: sorotan.id } })}
            style={styles.kartuSorotan}>
            <Image source={{ uri: sorotan.gambar }} style={styles.gambarSorotan} contentFit="cover" />
            <View style={styles.isiSorotan}>
              <Text style={styles.labelSorotan}>Pilihan chef</Text>
              <Text style={styles.judulSorotan}>{sorotan.nama}</Text>
              <Text style={styles.deskSorotan} numberOfLines={2}>
                {sorotan.deskripsi}
              </Text>
              <View style={styles.barisSorotan}>
                <Harga nilai={sorotan.harga} />
                <Text style={styles.ratingSorotan}>★ {sorotan.rating.toFixed(1)}</Text>
              </View>
            </View>
          </Pressable>
        </View>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.footerTeks}>
          Rasa Nusantara • Simulasi pemesanan untuk tugas Pemrograman Visual
        </Text>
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
    paddingBottom: spacing.xxl,
    gap: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  sapaan: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  namaAplikasi: {
    ...typography.display,
    color: colors.text,
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    maxWidth: 280,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTeks: {
    color: colors.surface,
    fontWeight: '800',
    fontSize: 15,
  },
  kartuKeranjang: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  kartuKeranjangIkon: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kartuKeranjangJudul: {
    ...typography.subtitle,
    color: colors.text,
  },
  kartuKeranjangSub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  seksi: {
    paddingHorizontal: spacing.lg,
  },
  barisKategori: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  kartuKategori: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs,
  },
  kartuKategoriIkon: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  kartuKategoriTeks: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.text,
  },
  kartuKategoriJumlah: {
    fontSize: 10,
    color: colors.textMuted,
  },
  grid: {
    gap: spacing.md,
  },
  barisGrid: {
    gap: spacing.md,
  },
  ditekan: {
    opacity: 0.85,
  },
  kartuSorotan: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow.card,
  },
  gambarSorotan: {
    width: '100%',
    height: 160,
  },
  isiSorotan: {
    padding: spacing.lg,
    gap: spacing.xs,
  },
  labelSorotan: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
  judulSorotan: {
    ...typography.title,
    color: colors.text,
  },
  deskSorotan: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  barisSorotan: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  ratingSorotan: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  footerTeks: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
