import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Ikon, type NamaIkon } from '@/components/ikon';
import { useKeranjang } from '@/features/keranjang/hooks/use-keranjang';
import { INISIAL_PROFIL, PROFIL } from '@/features/profil/data/pengguna';
import { colors, radius, shadow, spacing, typography } from '@/theme/tokens';

/** Halaman Profil (tab): identitas pengguna, statistik singkat, dan menu aplikasi. */
export default function ProfilScreen() {
  const insets = useSafeAreaInsets();
  const { jumlahItem } = useKeranjang();
  const [notifikasi, setNotifikasi] = useState(true);

  const menuPengaturan: { ikon: NamaIkon; label: string; ke?: '/keranjang' | '/katalog'; kanan?: string }[] = [
    { ikon: 'pesanan', label: 'Riwayat pesanan', kanan: '3 pesanan', ke: '/keranjang' },
    { ikon: 'favorit', label: 'Menu favorit', kanan: '4 menu', ke: '/katalog' },
    { ikon: 'lokasi', label: 'Alamat pengantaran', kanan: 'Belum diatur' },
    { ikon: 'bantuan', label: 'Bantuan & FAQ' },
    { ikon: 'info', label: 'Tentang aplikasi' },
  ];

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={[styles.isi, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.header}>
        <Text style={styles.judul}>Profil</Text>
        <Text style={styles.subJudul}>Kelola akun dan pengaturan aplikasi</Text>
      </View>

      {/* ---------- Kartu identitas ---------- */}
      <View style={styles.kartuIdentitas}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTeks}>{INISIAL_PROFIL}</Text>
        </View>
        <Text style={styles.nama}>{PROFIL.nama}</Text>
        <Text style={styles.email}>{PROFIL.email}</Text>
        <Text style={styles.bio}>{PROFIL.bio}</Text>

        <View style={styles.statistik}>
          <Statistik nilai={String(jumlahItem)} label="Item keranjang" />
          <View style={styles.pemisah} />
          <Statistik nilai="12" label="Pesanan" />
          <View style={styles.pemisah} />
          <Statistik nilai="4" label="Favorit" />
        </View>
      </View>

      {/* ---------- Info akun ---------- */}
      <View style={styles.seksi}>
        <Text style={styles.judulSeksi}>Informasi akun</Text>
        <View style={styles.kartuMenu}>
          <BarisInfo label="Nomor telepon" nilai={PROFIL.telepon} />
          <View style={styles.garis} />
          <BarisInfo label="Anggota sejak" nilai={PROFIL.anggotaSejak} />
          <View style={styles.garis} />
          <View style={styles.barisStatus}>
            <Text style={styles.labelInfo}>Status</Text>
            <View style={styles.pilMuda}>
              <Text style={styles.pilMudaTeks}>Anggota aktif</Text>
            </View>
          </View>
        </View>
      </View>

      {/* ---------- Pengaturan ---------- */}
      <View style={styles.seksi}>
        <Text style={styles.judulSeksi}>Pengaturan</Text>
        <View style={styles.kartuMenu}>
          <View style={styles.barisMenu}>
            <Ikon nama="notif" size={18} warna={colors.primary} />
            <Text style={styles.labelMenu}>Notifikasi promo</Text>
            <Switch
              value={notifikasi}
              onValueChange={setNotifikasi}
              trackColor={{ true: colors.primary, false: colors.border }}
              thumbColor={colors.surface}
            />
          </View>
          {menuPengaturan.map((menu) => (
            <View key={menu.label}>
              <View style={styles.garis} />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={menu.label}
                onPress={menu.ke ? () => router.push(menu.ke!) : undefined}
                style={({ pressed }) => [styles.barisMenu, pressed && !!menu.ke && styles.ditekan]}>
                <Ikon nama={menu.ikon} size={18} warna={colors.textSecondary} />
                <Text style={styles.labelMenu}>{menu.label}</Text>
                {menu.kanan ? <Text style={styles.nilaiMenu}>{menu.kanan}</Text> : null}
                <Ikon nama="panah" size={14} warna={colors.textMuted} />
              </Pressable>
            </View>
          ))}
        </View>
      </View>

      {/* ---------- Info aplikasi ---------- */}
      <View style={styles.kartuAplikasi}>
        <Text style={styles.namaAplikasi}>Rasa Nusantara</Text>
        <Text style={styles.versiAplikasi}>
          Versi {Constants.expoConfig?.version ?? '1.0.0'} • Expo SDK{' '}
          {Constants.expoConfig?.sdkVersion ?? '58'}
        </Text>
        <Text style={styles.deskAplikasi}>
          Aplikasi katalog dan simulasi pemesanan makanan, dibuat untuk tugas Pemrograman Visual
          dengan React Native + Expo Router.
        </Text>
        <Text
          style={styles.keluar}
          accessibilityRole="button"
          onPress={() => router.replace('/')}>
          Keluar ke Beranda
        </Text>
      </View>
    </ScrollView>
  );
}

function Statistik({ nilai, label }: { nilai: string; label: string }) {
  return (
    <View style={styles.itemStat}>
      <Text style={styles.nilaiStat}>{nilai}</Text>
      <Text style={styles.labelStat}>{label}</Text>
    </View>
  );
}

function BarisInfo({ label, nilai }: { label: string; nilai: string }) {
  return (
    <View style={styles.barisStatus}>
      <Text style={styles.labelInfo}>{label}</Text>
      <Text style={styles.nilaiInfo}>{nilai}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: colors.background,
  },
  isi: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  header: {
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
  kartuIdentitas: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.xs,
    ...shadow.card,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarTeks: {
    color: colors.surface,
    fontSize: 26,
    fontWeight: '800',
  },
  nama: {
    ...typography.title,
    color: colors.text,
  },
  email: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  bio: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: spacing.sm,
  },
  statistik: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignSelf: 'stretch',
  },
  itemStat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  nilaiStat: {
    ...typography.subtitle,
    fontSize: 18,
    color: colors.primary,
  },
  labelStat: {
    fontSize: 10,
    color: colors.textMuted,
  },
  pemisah: {
    width: 1,
    height: 26,
    backgroundColor: colors.border,
  },
  seksi: {
    gap: spacing.sm,
  },
  judulSeksi: {
    ...typography.subtitle,
    color: colors.text,
  },
  kartuMenu: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    ...shadow.card,
  },
  barisStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  labelInfo: {
    ...typography.body,
    color: colors.textSecondary,
  },
  nilaiInfo: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  pilMuda: {
    backgroundColor: colors.secondarySoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  pilMudaTeks: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.secondary,
  },
  barisMenu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  ditekan: {
    opacity: 0.6,
  },
  labelMenu: {
    ...typography.body,
    color: colors.text,
    flex: 1,
    fontWeight: '500',
  },
  nilaiMenu: {
    ...typography.caption,
    color: colors.textMuted,
  },
  garis: {
    height: 1,
    backgroundColor: colors.border,
  },
  kartuAplikasi: {
    alignItems: 'center',
    gap: 4,
    padding: spacing.lg,
  },
  namaAplikasi: {
    ...typography.title,
    color: colors.text,
  },
  versiAplikasi: {
    ...typography.caption,
    color: colors.textMuted,
  },
  deskAplikasi: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: spacing.xs,
  },
  keluar: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.danger,
    marginTop: spacing.md,
  },
});
