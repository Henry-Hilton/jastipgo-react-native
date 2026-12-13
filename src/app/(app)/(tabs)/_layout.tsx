// Set up the bottom tabs and safe-area space. Cart visibility follows the role, while PHP checks the role on writes.

import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSession } from '@/features/session';
import { colors } from '@/features/ui';

type IconName = keyof typeof Ionicons.glyphMap;

function tabIcon(outline: IconName, filled: IconName) {
  return function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    // Ionicons accepts text and platform colors, while the navigator can also supply a number.
    const tint = typeof color === 'number' ? colors.muted : color ?? colors.muted;
    return <Ionicons name={focused ? filled : outline} size={21} color={tint} />;
  };
}

export default function TabLayout() {
  const { session } = useSession();
  const insets = useSafeAreaInsets();

  // Reserve space for Android's system navigation bar (Back/Home/Recent Apps)
  // and for the iOS home indicator. This prevents the tab bar from being covered.
  const bottomInset = Math.max(insets.bottom, 6);

  return (
    <Tabs
      key={session?.role}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 1,
        },
        tabBarItemStyle: {
          paddingTop: 5,
        },
        tabBarStyle: {
          height: 66 + bottomInset,
          paddingTop: 5,
          paddingBottom: bottomInset,
          backgroundColor: colors.white,
          borderTopColor: colors.line,
          borderTopWidth: 1,
          elevation: 9,
          shadowColor: '#173326',
          shadowOpacity: 0.06,
          shadowRadius: 8,
        },
        sceneStyle: { backgroundColor: colors.paper },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Katalog', tabBarIcon: tabIcon('grid-outline', 'grid') }}
      />
      <Tabs.Screen
        name="favorites"
        options={{ title: 'Favorit', tabBarIcon: tabIcon('heart-outline', 'heart') }}
      />
      <Tabs.Screen
        name="trips"
        options={{ title: 'Trip', tabBarIcon: tabIcon('airplane-outline', 'airplane') }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Keranjang',
          tabBarIcon: tabIcon('cart-outline', 'cart'),
          href: session?.role === 'penitip' ? '/cart' : null,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{ title: 'Pesanan', tabBarIcon: tabIcon('receipt-outline', 'receipt') }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Akun',
          tabBarIcon: tabIcon('person-circle-outline', 'person-circle'),
        }}
      />
    </Tabs>
  );
}
