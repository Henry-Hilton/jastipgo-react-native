// Source comment. Editing it updates the explanation only.
// Share category controls and product cards between screens. The parent owns filter state and the router owns navigation.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { router } from 'expo-router';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Image, Pressable, Text, View } from 'react-native';
// Imports bindings from ./api. Changing these bindings changes which components or helpers are available in this file.
import { money, photoUrl, type Category, type Product } from './api';
// Imports bindings from ./ui. Changing these bindings changes which components or helpers are available in this file.
import { styles } from './ui';

// Defines Categories. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function Categories({ categories, selected, toggle }: {
  // Sets category entries rendered as chips. Changing the value affects the component or operation that receives this option.
  categories: Category[]; selected: number[]; toggle: (id: number) => void;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <View style={styles.row}>
      {/* map transforms each entry without changing the original array. Changing its input, options or callback changes the corresponding result. */}
      {categories.map(category => {
        // includes tests whether the list contains the supplied value. Changing its input, options or callback changes the corresponding result.
        const active = selected.includes(Number(category.id));
        // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
        return (
          // Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties.
          <Pressable
            // Key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            key={category.id}
            // AccessibilityRole sets semantic role exposed to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            accessibilityRole="button"
            // AccessibilityState sets state announced to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            accessibilityState={{ selected: active }}
            // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            onPress={() => toggle(Number(category.id))}
            // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            style={[styles.chip, active && styles.chipSelected]}
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          >
            {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
            <Text style={[styles.chipText, active && styles.chipTextSelected]}>{category.name}</Text>
          {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
          </Pressable>
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        );
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      })}
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines ProductGrid. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function ProductGrid({ products }: { products: Product[] }) {
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (!products.length) {
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return (
      // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      <View style={styles.emptyBox}>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.emptyTitle}>Belum ada barang</Text>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.muted}>Barang dari trip yang tersedia akan muncul di sini.</Text>
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    );
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <View style={styles.grid}>
      {/* map transforms each entry without changing the original array. Changing its input, options or callback changes the corresponding result. */}
      {products.map(product => (
        // Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties.
        <Pressable
          // AccessibilityRole sets semantic role exposed to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          accessibilityRole="button"
          // AccessibilityLabel sets name announced to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          accessibilityLabel={`Lihat detail ${product.name}`}
          // Key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          key={product.id}
          // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          style={({ pressed }) => [styles.productCard, pressed && { opacity: 0.88 }]}
          // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        >
          {/* AccessibilityLabel sets name announced to assistive technology. source sets image resource and URI. style sets visual and layout rules applied to the element. resizeMode sets how an image is fitted or cropped. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          {product.photo ? <Image accessibilityLabel={product.name} source={{ uri: photoUrl(product.photo) }} style={styles.productImage} resizeMode="cover" /> : null}
          {/* NumberOfLines sets visible line limit before truncation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text numberOfLines={2} style={styles.productName}>{product.name}</Text>
          {/* NumberOfLines sets visible line limit before truncation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text numberOfLines={1} style={styles.muted}>{product.trip_name}</Text>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.price}>{money(product.price)}</Text>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.muted}>{Number(product.stock) > 0 ? `Stok ${product.stock}` : 'Stok habis'}</Text>
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </Pressable>
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      ))}
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
