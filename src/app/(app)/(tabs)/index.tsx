// Source comment. Editing it updates the explanation only.
// Keep drafted search text separate from submitted filters. Wiring the request to draft text would fetch as the user types.

// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useState } from 'react';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import type { Category, Product } from '@/features/api';
// Imports bindings from @/features/products. Changing these bindings changes which components or helpers are available in this file.
import { Categories, ProductGrid } from '@/features/products';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Field, Page, styles, useData } from '@/features/ui';

// Defines Catalog. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Catalog() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call } = useSession();
  // Creates the name state and its setName updater. Changing the initializer changes the first render and can affect form defaults.
  const [name, setName] = useState('');
  // Creates the destination state and its setDestination updater. Changing the initializer changes the first render and can affect form defaults.
  const [destination, setDestination] = useState('');
  // Creates the filter state and its setFilter updater. Changing the initializer changes the first render and can affect form defaults.
  const [filter, setFilter] = useState({ name: '', destination: '' });
  // Creates the category state and its setCategory updater. Changing the initializer changes the first render and can affect form defaults.
  const [category, setCategory] = useState(0);

  // Calls the PHP API to load the category list. Change the action or argument names only with the corresponding PHP handler.
  const categories = useData(useCallback(() => call<Category[]>('categories'), [call]));
  // Assigns items from the expression shown. Edits change the value passed to later logic in this scope.
  const items = useData(
    // useCallback reuses a callback until a dependency changes. Changing its input, options or callback changes the corresponding result.
    useCallback(
      // Calls the PHP API to load active products using name, destination, category or favorite filters. Change the action or argument names only with the corresponding PHP handler.
      () => call<Product[]>('catalog', { ...filter, category_id: category }),
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      [call, category, filter]
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    )
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );

  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Edges sets device safe-area edges receiving padding. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <SafeAreaView edges={['top']} style={styles.page}>
      {/* Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Page title="Katalog">
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <View style={styles.card}>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.heading}>Temukan barang titipan</Text>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.muted}>Cari barang berdasarkan nama atau destinasi trip.</Text>
          {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. placeholder sets suggested text when an input is empty. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Field label="Nama barang" value={name} onChangeText={setName} maxLength={150} placeholder="Contoh: Tokyo Banana" />
          {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. placeholder sets suggested text when an input is empty. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Field label="Nama trip atau destinasi" value={destination} onChangeText={setDestination} maxLength={150} placeholder="Contoh: Jepang" />
          {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title="Cari barang" onPress={() => setFilter({ name: name.trim(), destination: destination.trim() })} />
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.heading}>Kategori</Text>
          {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
          <Categories
            // Categories sets category entries rendered as chips. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            categories={categories.data || []}
            // Selected sets ids whose selected styling is displayed. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            selected={category ? [category] : []}
            // Toggle sets callback that decides how the selected ids change. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            toggle={id => setCategory(category === id ? 0 : id)}
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          />
          {/* Error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Feedback error={categories.error} />
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>
        {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Feedback error={items.error} loading={items.loading} />
        {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {!!items.error && <Button title="Muat ulang" secondary onPress={() => void items.refresh()} />}
        {/* Products sets product rows shown in the grid. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {items.data && <ProductGrid products={items.data} />}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </Page>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </SafeAreaView>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
