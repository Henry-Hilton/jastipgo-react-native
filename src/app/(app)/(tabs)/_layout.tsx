// Source comment. Editing it updates the explanation only.
// Set up the bottom tabs and safe-area space. Cart visibility follows the role, while PHP checks the role on writes.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { Tabs } from 'expo-router';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import type { ColorValue } from 'react-native';
// Imports bindings from @expo/vector-icons/Ionicons. Changing the module or bindings must match the library’s exports and SDK version.
import Ionicons from '@expo/vector-icons/Ionicons';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { colors } from '@/features/ui';

// Assigns IconName from the expression shown. Edits change the value passed to later logic in this scope.
type IconName = keyof typeof Ionicons.glyphMap;

// Defines tabIcon. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function tabIcon(outline: IconName, filled: IconName) {
  // Controls foreground color. Changing these values affects each component using this style.
  return function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    // Source comment. Editing it updates the explanation only.
    // Ionicons accepts text and platform colors, while the navigator can also supply a number.
    // Assigns tint from the expression shown. Edits change the value passed to later logic in this scope.
    const tint = typeof color === 'number' ? colors.muted : color ?? colors.muted;
    // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    return <Ionicons name={focused ? filled : outline} size={21} color={tint} />;
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  };
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines TabLayout. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function TabLayout() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { session } = useSession();
  // Assigns insets from the expression shown. Edits change the value passed to later logic in this scope.
  const insets = useSafeAreaInsets();

  // Source comment. Editing it updates the explanation only.
  // Reserve space for Android's system navigation bar (Back/Home/Recent Apps)
  // Source comment. Editing it updates the explanation only.
  // and for the iOS home indicator. This prevents the tab bar from being covered.
  // max uses the largest supplied value. Changing its input, options or callback changes the corresponding result.
  const bottomInset = Math.max(insets.bottom, 6);

  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties.
    <Tabs
      // Key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      key={session?.role}
      // Assigns screenOptions from the expression shown. Edits change the value passed to later logic in this scope.
      screenOptions={{
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        headerShown: false,
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        tabBarActiveTintColor: colors.green,
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        tabBarInactiveTintColor: colors.muted,
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        tabBarLabelStyle: {
          // Controls text size. Changing these values affects each component using this style.
          fontSize: 10,
          // Controls type weight. Changing these values affects each component using this style.
          fontWeight: '600',
          // Controls space above the element. Changing these values affects each component using this style.
          marginTop: 1,
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        },
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        tabBarItemStyle: {
          // Controls space above the content. Changing these values affects each component using this style.
          paddingTop: 5,
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        },
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        tabBarStyle: {
          // Controls vertical size. Changing these values affects each component using this style.
          height: 66 + bottomInset,
          // Controls space above the content. Changing these values affects each component using this style.
          paddingTop: 5,
          // Controls space below the content. Changing these values affects each component using this style.
          paddingBottom: bottomInset,
          // Controls fill color. Changing these values affects each component using this style.
          backgroundColor: colors.white,
          // Controls top outline color. Changing these values affects each component using this style.
          borderTopColor: colors.line,
          // Controls top outline thickness. Changing these values affects each component using this style.
          borderTopWidth: 1,
          // Controls Android shadow depth. Changing these values affects each component using this style.
          elevation: 9,
          // Controls shadow tint. Changing these values affects each component using this style.
          shadowColor: '#173326',
          // Controls shadow transparency. Changing these values affects each component using this style.
          shadowOpacity: 0.06,
          // Controls shadow blur. Changing these values affects each component using this style.
          shadowRadius: 8,
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        },
        // Controls fill color. Changing these values affects each component using this style.
        sceneStyle: { backgroundColor: colors.paper },
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      }}
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    >
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <Tabs.Screen
        // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        name="index"
        // Assigns options from the expression shown. Edits change the value passed to later logic in this scope.
        options={{ title: 'Katalog', tabBarIcon: tabIcon('grid-outline', 'grid') }}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <Tabs.Screen
        // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        name="favorites"
        // Assigns options from the expression shown. Edits change the value passed to later logic in this scope.
        options={{ title: 'Favorit', tabBarIcon: tabIcon('heart-outline', 'heart') }}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <Tabs.Screen
        // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        name="trips"
        // Assigns options from the expression shown. Edits change the value passed to later logic in this scope.
        options={{ title: 'Trip', tabBarIcon: tabIcon('airplane-outline', 'airplane') }}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <Tabs.Screen
        // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        name="cart"
        // Assigns options from the expression shown. Edits change the value passed to later logic in this scope.
        options={{
          // Sets heading or button text. Changing the value affects the component or operation that receives this option.
          title: 'Keranjang',
          // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
          tabBarIcon: tabIcon('cart-outline', 'cart'),
          // Sets destination or null to hide this tab link. Changing the value affects the component or operation that receives this option.
          href: session?.role === 'penitip' ? '/cart' : null,
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <Tabs.Screen
        // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        name="orders"
        // Assigns options from the expression shown. Edits change the value passed to later logic in this scope.
        options={{ title: 'Pesanan', tabBarIcon: tabIcon('receipt-outline', 'receipt') }}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <Tabs.Screen
        // Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        name="account"
        // Assigns options from the expression shown. Edits change the value passed to later logic in this scope.
        options={{
          // Sets heading or button text. Changing the value affects the component or operation that receives this option.
          title: 'Akun',
          // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
          tabBarIcon: tabIcon('person-circle-outline', 'person-circle'),
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </Tabs>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
