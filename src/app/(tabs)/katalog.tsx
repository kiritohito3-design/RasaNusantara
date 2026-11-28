import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon } from '@/components/ikon';
import { getSemuaMakanan, type KategoriMakanan } from '@/features/katalog/data/makanan';
import {
  filterMakanan,
  ringkasanHasil,
  urutkanMakanan,
  type FilterKategori,
  type UrutanKatalog,
} from '@/features/katalog/logic/filter-makanan';
import { KartuMakanan } from '@/features/katalog/ui/kartu-makanan';
import { colors, radius, spacing, typography } from '@/theme/tokens';

const PILIHAN_KATEGORI: FilterKategori[] = ['Semua', 'Makanan Utama', 'Minuman', 'Snack'];
const PILIHAN_URUTAN: { kunci: UrutanKatalog; label: string }[] = [
  { kunci: 'default', label: 'Default' },
  { kunci: 'termurah', label: 'Termurah' },
  { kunci: 'termahal', label: 'Termahal' },
  { kunci: 'rating', label: 'Rating' },
];

/**
 * Halaman Katalog: pencarian nama makanan, filter kategori, urutan,
 * dan daftar makanan memakai FlatList (minimal 10 data).
 * Parameter `kategori` bisa dikirim dari Beranda.
 */
export default function KatalogScreen() {
  const insets = useSafeAreaInsets();
  const { kategori: kategoriParam } = useLocalSearchParams<{ kategori?: string }>();

  const [kataKunci, setKataKunci] = useState('');
  const [kategori, setKategori] = useState<FilterKategori>(
    PILIHAN_KATEGORI.includes(kategoriParam as KategoriMakanan) ? (kategoriParam as KategoriMakanan) : 'Semua',
  );
  const [urutan, setUrutan] = useState<UrutanKatalog>('default');

  const semuaMakanan = getSemuaMakanan();

  const hasil = useMemo(() => {
    const tersaring = filterMakanan(semuaMakanan, kataKunci, kategori);
    return urutkanMakanan(tersaring, urutan);
  }, [semuaMakanan, kataKunci, kategori, urutan]);

  return (
    <View style={[styles.layar, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.header}>
        <Text style={styles.judul}>Katalog Makanan</Text>
        <Text style={styles.subJudul}>Temukan menu favoritmu dari {semuaMakanan.length} pilihan</Text>
      </View>

      {/* ---------- Pencarian ---------- */}
      <View style={styles.kotakCari}>
        <Ikon nama="cari" size={16} warna={colors.textMuted} />
        <TextInput
          style={styles.inputCari}
          placeholder="Cari makanan, mis. sate, kopi..."
          placeholderTextColor={colors.textMuted}
          value={kataKunci}
          onChangeText={setKataKunci}
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Cari makanan"
        />
        {kataKunci.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Hapus pencarian"
            onPress={() => setKataKunci('')}
            hitSlop={8}>
            <Ikon nama="tutup" size={14} warna={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>

      {/* ---------- Filter kategori ---------- */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={PILIHAN_KATEGORI}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.barisFilter}
        renderItem={({ item }) => {
          const aktif = item === kategori;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Filter ${item}`}
              onPress={() => setKategori(item)}
              style={[styles.pil, aktif && styles.pilAktif]}>
              <Text style={[styles.pilTeks, aktif && styles.pilTeksAktif]}>{item}</Text>
            </Pressable>
          );
        }}
      />

      {/* ---------- Urutan + jumlah hasil ---------- */}
      <View style={styles.barisInfo}>
        <Text style={styles.infoHasil}>{ringkasanHasil(hasil.length, kataKunci)}</Text>
        <View style={styles.barisUrutan}>
          {PILIHAN_URUTAN.map((pilihan) => {
            const aktif = pilihan.kunci === urutan;
            return (
              <Pressable
                key={pilihan.kunci}
                accessibilityRole="button"
                accessibilityLabel={`Urutkan ${pilihan.label}`}
                onPress={() => setUrutan(pilihan.kunci)}>
                <Text style={[styles.urutanTeks, aktif && styles.urutanAktif]}>{pilihan.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* ---------- Daftar makanan (FlatList) ---------- */}
      <FlatList
        data={hasil}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <KartuMakanan makanan={item} varian="baris" />}
        contentContainerStyle={styles.daftar}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Text style={styles.kosongJudul}>Menu tidak ditemukan</Text>
            <Text style={styles.kosongTeks}>
              Coba kata kunci lain atau ubah filter kategori.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setKataKunci('');
                setKategori('Semua');
              }}
              style={styles.tombolReset}>
              <Text style={styles.tombolResetTeks}>Reset pencarian</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    gap: 2,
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
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    height: 46,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputCari: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    paddingVertical: 0,
  },
  barisFilter: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  pil: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pilAktif: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  pilTeks: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  pilTeksAktif: {
    color: colors.surface,
  },
  barisInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  infoHasil: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  barisUrutan: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  urutanTeks: {
    fontSize: 11,
    color: colors.textMuted,
  },
  urutanAktif: {
    color: colors.primary,
    fontWeight: '700',
  },
  daftar: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  kosong: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.sm,
  },
  kosongJudul: {
    ...typography.subtitle,
    color: colors.text,
  },
  kosongTeks: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  tombolReset: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  tombolResetTeks: {
    ...typography.caption,
    color: colors.primaryDark,
    fontWeight: '700',
  },
});
