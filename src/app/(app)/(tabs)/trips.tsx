// Source comment. Editing it updates the explanation only.
// Select active trips for buyers and owned trips for sellers. Changing mine changes which list the backend returns.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { router } from 'expo-router';
// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from react-native-safe-area-context. Changing the module or bindings must match the library’s exports and SDK version.
import { SafeAreaView } from 'react-native-safe-area-context';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import { statusLabels, type Trip } from '@/features/api';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/trip-forms. Changing these bindings changes which components or helpers are available in this file.
import { TripForm } from '@/features/trip-forms';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Page, styles, useData } from '@/features/ui';

// Defines Trips. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function Trips() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { session, call } = useSession();
  // Assigns mine from the expression shown. Edits change the value passed to later logic in this scope.
  const mine = session?.role === 'jastiper';
  // Creates the creating state and its setCreating updater. Changing the initializer changes the first render and can affect form defaults.
  const [creating, setCreating] = useState(false);
  // Calls the PHP API to list active trips or trips owned by the signed-in seller. Change the action or argument names only with the corresponding PHP handler.
  const state = useData(useCallback(() => call<Trip[]>('trips', { mine }), [call, mine]));
  // Edges sets device safe-area edges receiving padding. style sets visual and layout rules applied to the element. title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <SafeAreaView edges={['top']} style={styles.page}><Page title={mine ? 'Trip saya' : 'Temukan trip'}>
    {/* Cancel sets callback that dismisses the current form. done sets callback after a successful submission. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {mine && (creating ? <TripForm cancel={() => setCreating(false)} done={async id => {
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      setCreating(false);
      // push adds the supplied route to the navigation stack. Changing its input, options or callback changes the corresponding result.
      router.push({ pathname: '/trip/[id]', params: { id } });
    // Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    }} /> : <Button title="Buka trip" onPress={() => setCreating(true)} />)}
    {/* Loading sets condition that shows a spinner. error sets message displayed on failure. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback loading={state.loading} error={state.error} />
    {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!state.error && <Button title="Muat ulang" onPress={() => void state.refresh()} />}
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {state.data?.length === 0 && <Text style={styles.muted}>Belum ada trip.</Text>}
    {/* Style sets visual and layout rules applied to the element. key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {state.data?.map(trip => <View style={styles.card} key={trip.id}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>{trip.name}</Text>
      {/* Displays a localized label for the backend status. Renaming a status code requires updating the server and the transition logic. */}
      <Text style={styles.text}>{trip.destination} · {statusLabels[trip.status]}</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{trip.departure} s.d. {trip.return_date} · {trip.owner_name}</Text>
      {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title="Lihat trip" secondary onPress={() => router.push({ pathname: '/trip/[id]', params: { id: trip.id } })} />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>)}
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Page></SafeAreaView>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
