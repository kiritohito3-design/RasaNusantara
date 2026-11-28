import { Image, type ImageStyle } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, shadow, typography } from '@/theme/tokens';
import type { Makanan } from '../data/makanan';
import { formatRupiah } from '../logic/format';

type Props = {
  makanan: Makanan;
  /** 'grid' = kartu dua kolom (Beranda), 'baris' = daftar lebar (Katalog) */
  varian?: 'grid' | 'baris';
  /** Ukuran gambar lebih kecil untuk kartu di dalam grid dua kolom */
  ukuranKecil?: boolean;
};

/**
 * Kartu makanan — hanya presentasi. Semua data masuk lewat props,
 * navigasi ke detail dilakukan dengan router.push memakai ID makanan.
 */
export function KartuMakanan({ makanan, varian = 'grid', ukuranKecil = false }: Props) {
  const bukaDetail = () =>
    router.push({ pathname: '/detail/[id]', params: { id: makanan.id } });

  if (varian === 'baris') {
    return (
      <Pressable
        testID={`kartu-${makanan.id}`}
        accessibilityRole="button"
        accessibilityLabel={`Lihat detail ${makanan.nama}`}
        onPress={bukaDetail}
        style={({ pressed }) => [styles.kartuBaris, pressed && styles.ditekan]}>
        <Gambar uri={makanan.gambar} style={styles.gambarBaris} />
        <View style={styles.isiBaris}>
          <View style={styles.barisJudul}>
            <Text style={styles.namaBaris} numberOfLines={1}>
              {makanan.nama}
            </Text>
            {makanan.label ? (
              <View style={styles.pilKecil}>
                <Text style={styles.pilKecilTeks}>{makanan.label}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.kategoriBaris}>{makanan.kategori}</Text>
          <Text style={styles.deskripsiBaris} numberOfLines={2}>
            {makanan.deskripsi}
          </Text>
          <View style={styles.barisHarga}>
            <Text style={styles.hargaBaris}>{formatRupiah(makanan.harga)}</Text>
            <Rating nilai={makanan.rating} />
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      testID={`kartu-${makanan.id}`}
      accessibilityRole="button"
      accessibilityLabel={`Lihat detail ${makanan.nama}`}
      onPress={bukaDetail}
      style={({ pressed }) => [styles.kartuGrid, pressed && styles.ditekan]}>
      <View>
        <Gambar uri={makanan.gambar} style={[styles.gambarGrid, ukuranKecil && styles.gambarKecil]} />
        {makanan.label ? (
          <View style={styles.pilLabel}>
            <Text style={styles.pilLabelTeks}>{makanan.label}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.isiGrid}>
        <Text style={styles.namaGrid} numberOfLines={1}>
          {makanan.nama}
        </Text>
        <View style={styles.barisRating}>
          <Rating nilai={makanan.rating} />
          <Text style={styles.titik}>•</Text>
          <Text style={styles.kategoriGrid} numberOfLines={1}>
            {makanan.kategori}
          </Text>
        </View>
        <Text style={styles.hargaGrid}>{formatRupiah(makanan.harga)}</Text>
      </View>
    </Pressable>
  );
}

function Gambar({ uri, style }: { uri: string; style: ImageStyle | (ImageStyle | false)[] }) {
  return <Image source={{ uri }} style={style} contentFit="cover" transition={150} />;
}

function Rating({ nilai }: { nilai: number }) {
  return (
    <View style={styles.barisRating}>
      <Text style={styles.bintang}>★</Text>
      <Text style={styles.ratingTeks}>{nilai.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ditekan: {
    opacity: 0.86,
    transform: [{ scale: 0.99 }],
  },

  /* ---------- grid ---------- */
  kartuGrid: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  gambarGrid: {
    width: '100%',
    height: 118,
  },
  gambarKecil: {
    height: 96,
  },
  isiGrid: {
    padding: 12,
    gap: 4,
  },
  namaGrid: {
    ...typography.subtitle,
    color: colors.text,
  },
  kategoriGrid: {
    ...typography.caption,
    color: colors.textMuted,
    flexShrink: 1,
  },
  hargaGrid: {
    ...typography.price,
    color: colors.primary,
    marginTop: 2,
  },
  pilLabel: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.text,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  pilLabelTeks: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '700',
  },

  /* ---------- baris ---------- */
  kartuBaris: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    ...shadow.card,
  },
  gambarBaris: {
    width: 96,
    height: 96,
    borderRadius: radius.md,
  },
  isiBaris: {
    flex: 1,
    paddingVertical: 4,
    gap: 2,
  },
  barisJudul: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  namaBaris: {
    ...typography.subtitle,
    color: colors.text,
    flexShrink: 1,
  },
  pilKecil: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  pilKecilTeks: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  kategoriBaris: {
    ...typography.caption,
    color: colors.textMuted,
  },
  deskripsiBaris: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  barisHarga: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  hargaBaris: {
    ...typography.price,
    color: colors.primary,
  },

  /* ---------- rating ---------- */
  barisRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  bintang: {
    fontSize: 11,
    color: colors.warning,
  },
  ratingTeks: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  titik: {
    fontSize: 10,
    color: colors.textMuted,
    marginHorizontal: 2,
  },
});
