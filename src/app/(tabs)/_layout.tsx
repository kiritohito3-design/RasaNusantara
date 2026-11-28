import { Tabs } from 'expo-router/js-tabs';
import { Platform, StyleSheet } from 'react-native';

import { Ikon, type NamaIkon } from '@/components/ikon';
import { useKeranjang } from '@/features/keranjang/hooks/use-keranjang';
import { colors, spacing } from '@/theme/tokens';

/**
 * Bottom Tab Navigator (Expo Router JS Tabs).
 * Empat menu utama: Beranda, Katalog, Keranjang, Profil.
 * Di SDK 58, `Tabs` diimpor dari 'expo-router/js-tabs'.
 */
export default function TabLayout() {
  const { jumlahItem } = useKeranjang();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIkon nama="beranda" warna={String(color)} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="katalog"
        options={{
          title: 'Katalog',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIkon nama="katalog" warna={String(color)} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="keranjang"
        options={{
          title: 'Keranjang',
          tabBarBadge: jumlahItem > 0 ? jumlahItem : undefined,
          tabBarBadgeStyle: styles.lencana,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIkon nama="keranjang" warna={String(color)} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIkon nama="profil" warna={String(color)} size={size} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

function TabIkon({
  nama,
  warna,
  size,
  focused,
}: {
  nama: NamaIkon;
  warna: string;
  size: number;
  focused: boolean;
}) {
  return <Ikon nama={nama} size={size - 2} warna={focused ? colors.primary : warna} />;
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: Platform.OS === 'ios' ? 86 : 68,
    paddingTop: spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? spacing.xl : spacing.sm,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  lencana: {
    backgroundColor: colors.primary,
    color: colors.surface,
    fontSize: 10,
    fontWeight: '700',
  },
});
