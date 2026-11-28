import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Ikon, type NamaIkon } from '@/components/ikon';
import { formatRupiah } from '@/features/katalog/logic/format';
import { colors, radius, spacing, typography } from '@/theme/tokens';

/** Tombol utama aplikasi (primary action). */
export function TombolUtama({
  label,
  onPress,
  varian = 'utama',
  ikon,
  disabled,
  testID,
}: {
  label: string;
  onPress: () => void;
  varian?: 'utama' | 'sekunder' | 'bahaya';
  ikon?: NamaIkon;
  disabled?: boolean;
  testID?: string;
}) {
  const gayaWarna =
    varian === 'utama'
      ? { backgroundColor: colors.primary }
      : varian === 'bahaya'
        ? { backgroundColor: colors.dangerSoft }
        : { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border };

  const warnaTeks =
    varian === 'utama' ? colors.surface : varian === 'bahaya' ? colors.danger : colors.text;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tombol,
        gayaWarna,
        pressed && styles.ditekan,
        disabled && styles.nonaktif,
      ]}>
      {ikon ? <Ikon nama={ikon} size={16} warna={warnaTeks} /> : null}
      <Text style={[styles.teksTombol, { color: warnaTeks }]}>{label}</Text>
    </Pressable>
  );
}

/** Tombol ikon kecil, dipakai untuk +/- jumlah dan hapus item. */
export function TombolIkon({
  ikon,
  onPress,
  label,
  aktif = true,
  testID,
}: {
  ikon: NamaIkon;
  onPress: () => void;
  label: string;
  aktif?: boolean;
  testID?: string;
}) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tombolIkon,
        !aktif && styles.nonaktif,
        pressed && styles.ditekan,
      ]}>
      <Ikon nama={ikon} size={14} warna={aktif ? colors.text : colors.textMuted} />
    </Pressable>
  );
}

/** Badge kecil berwarna untuk kategori / label. */
export function Lencana({ teks, warnaLatar, warnaTeks }: { teks: string; warnaLatar?: string; warnaTeks?: string }) {
  return (
    <View style={[styles.lencana, warnaLatar ? { backgroundColor: warnaLatar } : null]}>
      <Text style={[styles.lencanaTeks, warnaTeks ? { color: warnaTeks } : null]}>{teks}</Text>
    </View>
  );
}

/** Teks harga dengan format rupiah. */
export function Harga({ nilai, besar = false }: { nilai: number; besar?: boolean }) {
  return (
    <Text style={[styles.harga, besar && styles.hargaBesar]}>{formatRupiah(nilai)}</Text>
  );
}

export function JudulBagian({ judul, aksi }: { judul: string; aksi?: { label: string; onPress: () => void } }) {
  return (
    <View style={styles.judulBagian}>
      <Text style={styles.judulTeks}>{judul}</Text>
      {aksi ? (
        <Pressable accessibilityRole="button" onPress={aksi.onPress} hitSlop={8}>
          <Text style={styles.aksiTeks}>{aksi.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export type { NamaIkon };

const styles = StyleSheet.create({
  tombol: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
  },
  teksTombol: {
    fontSize: 15,
    fontWeight: '700',
  },
  ditekan: {
    opacity: 0.8,
  },
  nonaktif: {
    opacity: 0.45,
  },
  tombolIkon: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  lencana: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  lencanaTeks: {
    ...typography.caption,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  judulBagian: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  judulTeks: {
    ...typography.title,
    color: colors.text,
  },
  aksiTeks: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
  harga: {
    ...typography.price,
    color: colors.primary,
  },
  hargaBesar: {
    fontSize: 22,
    fontWeight: '800',
  },
});
