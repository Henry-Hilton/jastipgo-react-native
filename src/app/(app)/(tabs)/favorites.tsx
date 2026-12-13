// Source comment. Editing it updates the explanation only.
// Use the catalog with favorites enabled. Removing the flag returns the regular catalog instead of the signed-in user’s saved items.

// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback } from 'react';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text } from 'react-native';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import type { Product } from '@/features/api';
// Imports bindings from @/features/products. Changing these bindings changes which components or helpers are available in this file.
import { ProductGrid } from '@/features/products';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Page, styles, useData } from '@/features/ui';

// Defines Favorites. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Favorites() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call } = useSession();
  // Calls the PHP API to load active products using name, destination, category or favorite filters. Change the action or argument names only with the corresponding PHP handler.
  const state = useData(useCallback(() => call<Product[]>('catalog', { favorites: true }), [call]));

  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Edges sets device safe-area edges receiving padding. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <SafeAreaView edges={['top']} style={styles.page}>
      {/* Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Page title="Favorit">
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.muted}>Barang yang kamu simpan agar mudah ditemukan kembali.</Text>
        {/* Loading sets condition that shows a spinner. error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Feedback loading={state.loading} error={state.error} />
        {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {!!state.error && <Button title="Muat ulang" secondary onPress={() => void state.refresh()} />}
        {/* Products sets product rows shown in the grid. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {state.data && <ProductGrid products={state.data} />}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </Page>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </SafeAreaView>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
