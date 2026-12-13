// Source comment. Editing it updates the explanation only.
// Wait for session restoration before showing protected routes. Changing a guard controls which screens appear, but PHP still authorizes requests.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { Stack } from 'expo-router';
// Imports bindings from expo-status-bar. Changing the module or bindings must match the library’s exports and SDK version.
import { StatusBar } from 'expo-status-bar';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { SessionProvider, useSession } from '@/features/session';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { colors, Feedback } from '@/features/ui';

// Defines Navigation. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function Navigation() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { ready, session } = useSession();
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (!ready) return <Feedback loading />;
  // Controls fill color. Changing these values affects each component using this style.
  return <Stack screenOptions={{ headerTintColor: colors.green, headerStyle: { backgroundColor: colors.paper } }}>
    {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
    <Stack.Protected guard={!session}>
      {/* Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Stack.Screen name="login" options={{ headerShown: false }} />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </Stack.Protected>
    {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
    <Stack.Protected guard={!!session}>
      {/* Name sets icon or route identifier. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Stack.Screen name="(app)" options={{ headerShown: false }} />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </Stack.Protected>
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Stack>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines Layout. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Layout() {
  // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <SessionProvider><StatusBar style="dark" /><Navigation /></SessionProvider>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
