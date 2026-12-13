// Source comment. Editing it updates the explanation only.
// Read totals from cart rows and submit checkout by operation key. PHP recalculates totals and checks stock inside the transaction.

// Imports bindings from expo-crypto. Changing the module or bindings must match the library’s exports and SDK version.
import { randomUUID } from 'expo-crypto';
// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useRef, useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import { ApiError, money, type CartItem } from '@/features/api';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Page, styles, useAction, useData } from '@/features/ui';

// Defines Cart. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Cart() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call, session } = useSession();
  // Calls the PHP API to load the signed-in user’s basket. Change the action or argument names only with the corresponding PHP handler.
  const state = useData(useCallback(() => call<CartItem[]>('cart'), [call]));
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the notice state and its setNotice updater. Changing the initializer changes the first render and can affect form defaults.
  const [notice, setNotice] = useState('');
  // Assigns operation from the expression shown. Edits change the value passed to later logic in this scope.
  const operation = useRef<string | null>(null);
  // Creates the retry state and its setRetry updater. Changing the initializer changes the first render and can affect form defaults.
  const [retry, setRetry] = useState(false);
  // Assigns cart from the expression shown. Edits change the value passed to later logic in this scope.
  const cart = state.data || [];
  // reduce combines entries into one accumulated value. Changing its input, options or callback changes the corresponding result.
  const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

  // Defines setQuantity. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  function setQuantity(item: CartItem, quantity: number) {
    // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
    void action.run(async () => {
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      setNotice('');
      // Calls the PHP API to set a product’s quantity, with zero removing it. Change the action or argument names only with the corresponding PHP handler.
      await call('cart_set', { product_id: item.id, quantity });
      // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
      await state.refresh();
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    });
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Title sets heading or button text. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  if (session?.role !== 'penitip') return <Page title="Keranjang"><Text style={styles.text}>Buka keranjang sebagai Penitip.</Text></Page>;

  // Edges sets device safe-area edges receiving padding. style sets visual and layout rules applied to the element. title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <SafeAreaView edges={['top']} style={styles.page}><Page title="Keranjang">
    {/* Loading sets condition that shows a spinner. error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback loading={state.loading || action.busy} error={action.error || state.error} />
    {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!state.error && <Button title="Muat ulang" onPress={() => void state.refresh()} />}
    {/* AccessibilityLiveRegion sets when screen readers announce updates. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!notice && <Text accessibilityLiveRegion="polite" style={styles.text}>{notice}</Text>}
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {state.data && !cart.length && <Text style={styles.muted}>Keranjang masih kosong.</Text>}
    {/* Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {cart.map(item => <View key={item.id} style={styles.card}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>{item.name}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{item.trip_name} · Stok {item.stock}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.text}>{item.quantity} × {money(item.price)}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <View style={styles.row}>
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title="Kurangi" secondary disabled={action.busy || retry || item.quantity <= 1} onPress={() => setQuantity(item, Number(item.quantity) - 1)} />
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title="Tambah" secondary disabled={action.busy || retry || Number(item.quantity) >= Number(item.stock)} onPress={() => setQuantity(item, Number(item.quantity) + 1)} />
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title="Hapus" secondary disabled={action.busy || retry} onPress={() => setQuantity(item, 0)} />
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>)}
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {(cart.length > 0 || retry) && <View style={styles.card}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>Total {money(total)}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>Pembayaran ditahan sampai barang diterima.</Text>
      {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title={retry ? 'Coba checkout yang sama' : 'Bayar dengan saldo'} disabled={action.busy || state.loading}
        // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        onPress={() => void action.run(async () => {
          // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
          setNotice('');
          // Generates a fresh idempotency key for this operation. Reusing a key for a different operation can suppress a valid request, and regenerating one on retry can duplicate the operation.
          operation.current ||= randomUUID();
          // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
          let result;
          // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
          try { result = await call<{ checkout_id: number }>('checkout', { operation_key: operation.current }); }
          // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
          catch (error) {
            // Assigns uncertain from the expression shown. Edits change the value passed to later logic in this scope.
            const uncertain = error instanceof ApiError && (error.status === 0 || error.status >= 500);
            // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
            setRetry(uncertain);
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!uncertain) operation.current = null;
            // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
            throw error;
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          }
          // Assigns current from the expression shown. Edits change the value passed to later logic in this scope.
          operation.current = null;
          // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
          setRetry(false);
          // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
          setNotice('Checkout #' + result.checkout_id + ' berhasil.');
          // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
          await state.refresh();
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        })} />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>}
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Page></SafeAreaView>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
