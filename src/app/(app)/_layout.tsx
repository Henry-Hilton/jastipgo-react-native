// Source comment. Editing it updates the explanation only.
// Declare the authenticated stack. Route names must match the folders so product and trip links resolve.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { Stack } from 'expo-router';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { colors } from '@/features/ui';

// Defines AppLayout. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function AppLayout() {
  // Controls fill color. Changing these values affects each component using this style.
  return <Stack screenOptions={{ headerTintColor: colors.green, headerStyle: { backgroundColor: colors.paper } }}>
    {/* Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    {/* Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Stack.Screen name="trip/[id]" options={{ title: 'Detail trip' }} />
    {/* Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Stack.Screen name="product/[id]" options={{ title: 'Detail barang' }} />
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Stack>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
