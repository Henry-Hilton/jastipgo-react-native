// Source comment. Editing it updates the explanation only.
// Show account, wallet and inbox. Keep the pending top-up key until the outcome is known so retrying a lost response does not credit the wallet twice.

// Imports bindings from @react-native-async-storage/async-storage. Changing the module or bindings must match the library’s exports and SDK version.
import AsyncStorage from '@react-native-async-storage/async-storage';
// Imports bindings from expo-crypto. Changing the module or bindings must match the library’s exports and SDK version.
import { randomUUID } from 'expo-crypto';
// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import { ApiError, baseUrl, money, type Notice, type Wallet } from '@/features/api';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/trip-forms. Changing these bindings changes which components or helpers are available in this file.
import { numberField } from '@/features/trip-forms';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Field, Page, styles, useAction, useData } from '@/features/ui';

// Defines Account. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Account() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call, session, changeRole, logout } = useSession();
  // Calls the PHP API to load wallet balance and ledger entries. Change the action or argument names only with the corresponding PHP handler.
  const wallet = useData(useCallback(() => call<Wallet>('wallet'), [call]));
  // Controls request polling while the screen is focused. Shortening the interval makes updates arrive faster but increases API traffic.
  const inbox = useData(useCallback(() => call<Notice[]>('inbox'), [call]), 15_000);
  // Creates the amount state and its setAmount updater. Changing the initializer changes the first render and can affect form defaults.
  const [amount, setAmount] = useState('');
  // Creates the notice state and its setNotice updater. Changing the initializer changes the first render and can affect form defaults.
  const [notice, setNotice] = useState('');
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Assigns pendingKey from the expression shown. Edits change the value passed to later logic in this scope.
  const pendingKey = 'jastipgo.topup:' + baseUrl + ':' + session?.user.id;

  // Defines topup. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  async function topup() {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setNotice('');
    // getItem loads data for the supplied local storage key. Changing its input, options or callback changes the corresponding result.
    let operation = await AsyncStorage.getItem(pendingKey).then(raw => raw ? JSON.parse(raw) as { key: string; amount: number } : null);
    // Assigns retrying from the expression shown. Edits change the value passed to later logic in this scope.
    const retrying = !!operation;
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!operation) {
      // Generates a fresh idempotency key for this operation. Reusing a key for a different operation can suppress a valid request, and regenerating one on retry can duplicate the operation.
      operation = { key: randomUUID(), amount: numberField(amount, 'Nominal', 1000, 10000000) };
      // setItem stores the serialized value under the supplied key. Changing its input, options or callback changes the corresponding result.
      await AsyncStorage.setItem(pendingKey, JSON.stringify(operation));
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    try {
      // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
      await call('topup', { amount: operation.amount, operation_key: operation.key });
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    } catch (error) {
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (error instanceof ApiError && error.status >= 400 && error.status < 500 && error.status !== 401) {
        // removeItem deletes the local storage entry under the supplied key. Changing its input, options or callback changes the corresponding result.
        await AsyncStorage.removeItem(pendingKey);
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      }
      // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
      throw error;
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // removeItem deletes the local storage entry under the supplied key. Changing its input, options or callback changes the corresponding result.
    await AsyncStorage.removeItem(pendingKey);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setAmount('');
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setNotice((retrying ? 'Top-up sebelumnya dikonfirmasi ' : 'Top-up berhasil ') + money(operation.amount) + '.');
    // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
    await wallet.refresh();
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Edges sets device safe-area edges receiving padding. style sets visual and layout rules applied to the element. title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <SafeAreaView edges={['top']} style={styles.page}><Page title="Akun">
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <View style={styles.card}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>{session?.user.name}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{session?.user.email}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.text}>Peran aktif {session?.role === 'jastiper' ? 'Jastiper' : 'Penitip'}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <View style={styles.row}>
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title={session?.role === 'jastiper' ? 'Pindah ke Penitip' : 'Pindah ke Jastiper'} disabled={action.busy}
          // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          onPress={() => void action.run(() => changeRole(session?.role === 'jastiper' ? 'penitip' : 'jastiper'))} />
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title="Keluar" secondary disabled={action.busy} onPress={() => void action.run(logout)} />
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
    {/* Loading sets condition that shows a spinner. error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback loading={wallet.loading || action.busy} error={action.error || wallet.error} />
    {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!wallet.error && <Button title="Muat ulang saldo" onPress={() => void wallet.refresh()} />}
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <View style={styles.card}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>Saldo {wallet.data ? money(wallet.data.balance) : ''}</Text>
      {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. keyboardType sets keyboard layout offered for input. placeholder sets suggested text when an input is empty. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Field label="Nominal top-up (Rp)" value={amount} onChangeText={setAmount} keyboardType="number-pad" placeholder="Minimal Rp1.000" />
      {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title="Top-up saldo" disabled={action.busy} onPress={() => void action.run(topup)} />
      {/* AccessibilityLiveRegion sets when screen readers announce updates. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {!!notice && <Text accessibilityLiveRegion="polite" style={styles.text}>{notice}</Text>}
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.heading}>Riwayat saldo</Text>
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {wallet.data?.ledger.length === 0 && <Text style={styles.muted}>Belum ada transaksi.</Text>}
    {/* Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {wallet.data?.ledger.map(entry => <View key={entry.id} style={styles.card}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.text}>{entry.description} · {money(entry.amount)}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{entry.created_at}</Text>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>)}
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.heading}>Kotak masuk</Text>
    {/* Loading sets condition that shows a spinner. error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback loading={inbox.loading} error={inbox.error} />
    {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!inbox.error && <Button title="Muat ulang pesan" onPress={() => void inbox.refresh()} />}
    {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {inbox.data?.some(item => !Number(item.is_read)) && <Button title="Tandai semua dibaca" secondary disabled={action.busy}
      // Calls the PHP API to mark the user’s notifications read. Change the action or argument names only with the corresponding PHP handler.
      onPress={() => void action.run(async () => { await call('read_inbox'); await inbox.refresh(); })} />}
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {inbox.data?.length === 0 && <Text style={styles.muted}>Belum ada pesan.</Text>}
    {/* Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {inbox.data?.map(item => <View key={item.id} style={styles.card}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.text}>{item.message}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{item.created_at}{Number(item.is_read) ? '' : ' · Baru'}</Text>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>)}
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Page></SafeAreaView>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
