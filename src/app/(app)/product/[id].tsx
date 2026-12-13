// Source comment. Editing it updates the explanation only.
// Load a product by its route ID. The role and owner checks control shopping buttons, and the backend validates the write.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { router, useLocalSearchParams } from 'expo-router';
// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import { money, type CartItem, type Product } from '@/features/api';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/trip-forms. Changing these bindings changes which components or helpers are available in this file.
import { numberField } from '@/features/trip-forms';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Field, Page, Photo, styles, useAction, useData } from '@/features/ui';

// Defines ProductDetail. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function ProductDetail() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { id } = useLocalSearchParams<{ id: string }>();
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call, session } = useSession();
  // Calls the PHP API to load one product and buyer reviews. Change the action or argument names only with the corresponding PHP handler.
  const state = useData(useCallback(() => call<Product>('product', { id: Number(id) }), [call, id]));
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the quantity state and its setQuantity updater. Changing the initializer changes the first render and can affect form defaults.
  const [quantity, setQuantity] = useState('1');
  // Creates the notice state and its setNotice updater. Changing the initializer changes the first render and can affect form defaults.
  const [notice, setNotice] = useState('');
  // Assigns product from the expression shown. Edits change the value passed to later logic in this scope.
  const product = state.data;
  // Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <Page title={product?.name || 'Barang'}>
    {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback error={state.error || action.error} loading={state.loading || action.busy} />
    {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!state.error && <Button title="Muat ulang" onPress={() => void state.refresh()} />}
    {/* Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch. */}
    {product && <>
      {/* Path sets server image path. label sets field label. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Photo path={product.photo} label={product.name} />
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>{money(product.price)} · Stok {product.stock}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.text}>{product.description}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{product.categories.map(category => category.name).join(' · ')}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <View style={styles.row}>
        {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title={product.trip_name} secondary onPress={() => router.push({ pathname: '/trip/[id]', params: { id: product.trip_id } })} />
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title={Number(product.favorite) ? 'Hapus favorit' : 'Simpan favorit'} secondary disabled={action.busy}
          // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          onPress={() => void action.run(async () => {
            // Calls the PHP API to insert or remove the user’s saved product. Change the action or argument names only with the corresponding PHP handler.
            await call('favorite', { product_id: product.id, enabled: !Number(product.favorite) });
            // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
            await state.refresh();
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          })} />
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {session?.role === 'penitip' && Number(session.user.id) !== Number(product.owner_id) && <View style={styles.card}>
        {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. keyboardType sets keyboard layout offered for input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Field label="Jumlah tambahan" value={quantity} onChangeText={setQuantity} keyboardType="number-pad" />
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title="Tambahkan ke keranjang" disabled={action.busy || product.stock < 1} onPress={() => void action.run(async () => {
          // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
          setNotice('');
          // Assigns amount from the expression shown. Edits change the value passed to later logic in this scope.
          const amount = numberField(quantity, 'Jumlah', 1, Number(product.stock));
          // Calls the PHP API to load the signed-in user’s basket. Change the action or argument names only with the corresponding PHP handler.
          const cart = await call<CartItem[]>('cart');
          // find returns the first matching entry or undefined. Changing its input, options or callback changes the corresponding result.
          const existing = cart.find(item => Number(item.id) === Number(product.id));
          // Calls the PHP API to set a product’s quantity, with zero removing it. Change the action or argument names only with the corresponding PHP handler.
          await call('cart_set', { product_id: product.id, quantity: Number(existing?.quantity || 0) + amount });
          // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
          setNotice('Barang ditambahkan ke keranjang.');
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        })} />
        {/* AccessibilityLiveRegion sets when screen readers announce updates. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {!!notice && <Text accessibilityLiveRegion="polite" style={styles.text}>{notice}</Text>}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>}
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>Ulasan pembeli</Text>
      {/* Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {product.reviews?.length ? product.reviews.map(review => <View key={review.id} style={styles.card}>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.text}>{review.buyer_name} · {review.rating}/5</Text>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.muted}>{review.comment}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      </View>) : <Text style={styles.muted}>Belum ada ulasan.</Text>}
    {/* Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error. */}
    </>}
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Page>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
