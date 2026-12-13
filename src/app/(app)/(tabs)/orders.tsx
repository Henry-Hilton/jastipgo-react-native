// Source comment. Editing it updates the explanation only.
// Display role-specific order actions. Changing a transition here also requires the PHP order rules to accept it.

// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import { money, statusLabels, type Order } from '@/features/api';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/trip-forms. Changing these bindings changes which components or helpers are available in this file.
import { numberField } from '@/features/trip-forms';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Field, Page, styles, useAction, useData } from '@/features/ui';

// Defines Orders. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Orders() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call, session } = useSession();
  // Assigns seller from the expression shown. Edits change the value passed to later logic in this scope.
  const seller = session?.role === 'jastiper';
  // Calls the PHP API to load buyer or seller orders and their line items. Change the action or argument names only with the corresponding PHP handler.
  const state = useData(useCallback(() => call<Order[]>('orders'), [call]));
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the review state and its setReview updater. Changing the initializer changes the first render and can affect form defaults.
  const [review, setReview] = useState<number>();
  // Creates the rating state and its setRating updater. Changing the initializer changes the first render and can affect form defaults.
  const [rating, setRating] = useState('5');
  // Creates the comment state and its setComment updater. Changing the initializer changes the first render and can affect form defaults.
  const [comment, setComment] = useState('');

  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Edges sets device safe-area edges receiving padding. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <SafeAreaView edges={['top']} style={styles.page}>
      {/* Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Page title={seller ? 'Pesanan masuk' : 'Pesanan saya'}>
        {/* Loading sets condition that shows a spinner. error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Feedback loading={state.loading || action.busy} error={action.error || state.error} />
        {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {!!state.error && <Button title="Muat ulang" secondary onPress={() => void state.refresh()} />}
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {state.data?.length === 0 && <Text style={styles.muted}>Belum ada pesanan.</Text>}
        {/* map transforms each entry without changing the original array. Changing its input, options or callback changes the corresponding result. */}
        {state.data?.map(order => {
          // Assigns items from the expression shown. Edits change the value passed to later logic in this scope.
          const items = Array.isArray(order.items) ? order.items : [];
          // Assigns next from the expression shown. Edits change the value passed to later logic in this scope.
          const next = seller ? ({ paid: 'purchased', purchased: 'delivered' } as Record<string, string>)[order.status]
            // Assigns status from the expression shown. Edits change the value passed to later logic in this scope.
            : order.status === 'delivered' ? 'completed' : undefined;
          // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
          return (
            // Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            <View key={order.id} style={styles.card}>
              {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
              <Text style={styles.heading}>Pesanan #{order.id}</Text>
              {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
              <Text style={styles.muted}>{order.trip_name} · {seller ? order.buyer_name : order.seller_name}</Text>
              {/* Displays a localized label for the backend status. Renaming a status code requires updating the server and the transition logic. */}
              <Text style={styles.text}>Status: {statusLabels[order.status]}</Text>
              {/* Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition. */}
              {items.length > 0
                // map transforms each entry without changing the original array. Changing its input, options or callback changes the corresponding result.
                ? items.map(item => (
                    // Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
                    <Text key={`${order.id}-${item.product_id}`} style={styles.text}>
                      {/* Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection. */}
                      {item.quantity} × {item.name} · {money(item.price)}
                    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
                    </Text>
                  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                  ))
                // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
                : <Text style={styles.muted}>Detail barang belum tersedia.</Text>}
              {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
              <Text style={styles.price}>{money(order.total)}</Text>
              {/* Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
              {next && <Button title={next === 'completed' ? 'Konfirmasi diterima' : next === 'purchased' ? 'Tandai sudah dibeli' : 'Tandai diserahkan'}
                // Disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
                disabled={action.busy} onPress={() => void action.run(async () => {
                  // Calls the PHP API to advance an order and release held payment when accepted. Change the action or argument names only with the corresponding PHP handler.
                  await call('order_status', { id: order.id, status: next });
                  // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
                  await state.refresh();
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                })} />}
              {/* Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch. */}
              {!seller && order.status === 'completed' && (order.rating
                // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
                ? <Text style={styles.muted}>Ulasan kamu {order.rating}/5</Text>
                // Assigns review from the expression shown. Edits change the value passed to later logic in this scope.
                : review === order.id ? <>
                  {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. keyboardType sets keyboard layout offered for input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
                  <Field label="Nilai (1–5)" value={rating} onChangeText={setRating} keyboardType="number-pad" />
                  {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
                  <Field label="Ulasan" value={comment} onChangeText={setComment} maxLength={1000} multiline />
                  {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
                  <Button title="Kirim ulasan" disabled={action.busy} onPress={() => void action.run(async () => {
                    // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
                    if (!comment.trim()) throw new Error('Tulis ulasan terlebih dahulu.');
                    // Calls the PHP API to save feedback for a completed order. Change the action or argument names only with the corresponding PHP handler.
                    await call('review', { order_id: order.id, rating: numberField(rating, 'Nilai', 1, 5), comment: comment.trim() });
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    setReview(undefined);
                    // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
                    await state.refresh();
                  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                  })} />
                  {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
                  <Button title="Batal" secondary disabled={action.busy} onPress={() => setReview(undefined)} />
                {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
                </> : <Button title="Tulis ulasan" secondary disabled={action.busy} onPress={() => {
                  // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                  setRating('5'); setComment(''); setReview(order.id);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }} />)}
            {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
            </View>
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          );
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        })}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </Page>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </SafeAreaView>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
