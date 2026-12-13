// Source comment. Editing it updates the explanation only.
// Load seller tools and check-in history with trip details. Polling frequency affects freshness and server load.

// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { useLocalSearchParams } from 'expo-router';
// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Text, View } from 'react-native';
// Imports bindings from @/features/api. Changing these bindings changes which components or helpers are available in this file.
import { money, statusLabels, type Category, type Product, type Request, type Trip } from '@/features/api';
// Imports bindings from @/features/checkin-map. Changing these bindings changes which components or helpers are available in this file.
import CheckinMap from '@/features/checkin-map';
// Imports bindings from @/features/products. Changing these bindings changes which components or helpers are available in this file.
import { ProductGrid } from '@/features/products';
// Imports bindings from @/features/session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from '@/features/session';
// Imports bindings from @/features/trip-forms. Changing these bindings changes which components or helpers are available in this file.
import { CheckinForm, ProductForm, RequestForm, TripForm } from '@/features/trip-forms';
// Imports bindings from @/features/ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, Feedback, Page, Photo, styles, useAction, useData } from '@/features/ui';

// Assigns Edit from the expression shown. Edits change the value passed to later logic in this scope.
type Edit = { kind: 'trip' } | { kind: 'product'; product?: Product } | { kind: 'approval'; request: Request };

// Defines TripDetail. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function TripDetail() {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { id } = useLocalSearchParams<{ id: string }>();
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { session, call } = useSession();
  // Controls request polling while the screen is focused. Shortening the interval makes updates arrive faster but increases API traffic.
  const state = useData(useCallback(() => call<Trip>('trip', { id: Number(id) }), [call, id]), 15_000);
  // Calls the PHP API to load the category list. Change the action or argument names only with the corresponding PHP handler.
  const categories = useData(useCallback(() => call<Category[]>('categories'), [call]));
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the edit state and its setEdit updater. Changing the initializer changes the first render and can affect form defaults.
  const [edit, setEdit] = useState<Edit | null>(null);
  // Creates the selected state and its setSelected updater. Changing the initializer changes the first render and can affect form defaults.
  const [selected, setSelected] = useState<number>();
  // Assigns trip from the expression shown. Edits change the value passed to later logic in this scope.
  const trip = state.data;
  // Assigns owner from the expression shown. Edits change the value passed to later logic in this scope.
  const owner = !!trip && Number(trip.owner_id) === Number(session?.user.id);
  // Assigns manage from the expression shown. Edits change the value passed to later logic in this scope.
  const manage = owner && session?.role === 'jastiper';
  // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' }).format(new Date());
  // Assigns active from the expression shown. Edits change the value passed to later logic in this scope.
  const active = !!trip && trip.status !== 'finished' && trip.return_date >= today;
  // Assigns duringTrip from the expression shown. Edits change the value passed to later logic in this scope.
  const duringTrip = active && trip.departure <= today;
  // find returns the first matching entry or undefined. Changing its input, options or callback changes the corresponding result.
  const point = trip?.checkins.find(item => item.id === selected) || trip?.checkins[0];
  // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
  const done = async () => { setEdit(null); await state.refresh(true); };
  // Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <Page title={trip?.name || 'Trip'}>
    {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback error={state.error || action.error} loading={state.loading || action.busy} />
    {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {!!state.error && <Button title="Muat ulang" onPress={() => void state.refresh()} />}
    {/* Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch. */}
    {trip && <>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <View style={styles.card}>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.heading}>{trip.destination}</Text>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.text}>{trip.departure} s.d. {trip.return_date}</Text>
        {/* Displays a localized label for the backend status. Renaming a status code requires updating the server and the transition logic. */}
        <Text style={styles.muted}>{trip.owner_name} · {statusLabels[trip.status]}</Text>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {manage && <View style={styles.row}>
          {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          {active && <Button title="Edit trip" secondary disabled={!!edit} onPress={() => setEdit({ kind: 'trip' })} />}
          {/* Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch. */}
          {(trip.status === 'live' || (duringTrip && trip.status === 'open')) && <Button
            // Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            title={trip.status === 'open' ? 'Mulai live trip' : 'Selesaikan trip'} secondary disabled={action.busy}
            // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
            onPress={() => void action.run(async () => {
              // Calls the PHP API to move an owned trip through the allowed lifecycle. Change the action or argument names only with the corresponding PHP handler.
              await call('trip_status', { id: trip.id, status: trip.status === 'open' ? 'live' : 'finished' });
              // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
              await state.refresh(true);
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            })} />}
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>
      {/* Done sets callback after a successful submission. cancel sets callback that dismisses the current form. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {edit?.kind === 'trip' && <TripForm trip={trip} done={done} cancel={() => setEdit(null)} />}
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>Barang dalam trip</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {manage && active && <View style={{ gap: 8 }}>
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title="Tambah barang" disabled={!!edit} onPress={() => setEdit({ kind: 'product' })} />
        {/* TripId sets trip identifier sent to the backend. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {edit?.kind === 'product' && !edit.product && <ProductForm tripId={trip.id}
          // Categories sets category entries rendered as chips. done sets callback after a successful submission. cancel sets callback that dismisses the current form. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          categories={categories.data || []} done={done} cancel={() => setEdit(null)} />}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>}
      {/* Products sets product rows shown in the grid. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <ProductGrid products={trip.products} />
      {/* Key sets identity used for React reconciliation. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {manage && active && trip.products.map(product => <View key={product.id} style={{ gap: 6 }}>
        {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Button title={'Edit ' + product.name} secondary disabled={!!edit} onPress={() => setEdit({ kind: 'product', product })} />
        {/* TripId sets trip identifier sent to the backend. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {edit?.kind === 'product' && edit.product?.id === product.id && <ProductForm tripId={trip.id} product={edit.product}
          // Categories sets category entries rendered as chips. done sets callback after a successful submission. cancel sets callback that dismisses the current form. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          categories={categories.data || []} done={done} cancel={() => setEdit(null)} />}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>)}
      {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {manage && !!categories.error && <Button title="Muat ulang kategori" secondary onPress={() => void categories.refresh()} />}
      {/* TripId sets trip identifier sent to the backend. done sets callback after a successful submission. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {!owner && active && session?.role === 'penitip' && <RequestForm tripId={trip.id} done={() => state.refresh(true)} />}
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>Riwayat request</Text>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {trip.requests.length === 0 && <Text style={styles.muted}>Belum ada request.</Text>}
      {/* Style sets visual and layout rules applied to the element. key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {trip.requests.map(item => <View style={styles.card} key={item.id}>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.heading}>{item.name}</Text>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.text}>{item.description}</Text>
        {/* Displays a localized label for the backend status. Renaming a status code requires updating the server and the transition logic. */}
        <Text style={styles.muted}>{item.buyer_name} · {statusLabels[item.status]}</Text>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {manage && active && item.status === 'pending' && <View style={styles.row}>
          {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title="Setujui" disabled={action.busy || !!edit} onPress={() => setEdit({ kind: 'approval', request: item })} />
          {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title="Tolak" secondary disabled={action.busy || !!edit} onPress={() => void action.run(async () => {
            // Calls the PHP API to accept or reject a trip request and publish approved stock. Change the action or argument names only with the corresponding PHP handler.
            await call('review_request', { id: item.id, approve: false });
            // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
            await state.refresh(true);
          // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
          })} />
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>}
        {/* TripId sets trip identifier sent to the backend. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {edit?.kind === 'approval' && edit.request.id === item.id && <ProductForm tripId={trip.id} approval={edit.request}
          // Categories sets category entries rendered as chips. done sets callback after a successful submission. cancel sets callback that dismisses the current form. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          categories={categories.data || []} done={done} cancel={() => setEdit(null)} />}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>)}
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {manage && <View style={styles.card}>
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Text style={styles.heading}>Ringkasan belanja</Text>
        {/* Style sets visual and layout rules applied to the element. key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {trip.summary?.length ? trip.summary.map(item => <Text style={styles.text} key={item.product_id + ':' + item.name}>
          {/* Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection. */}
          {item.quantity} × {item.name} · {money(item.total)}
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        </Text>) : <Text style={styles.muted}>Belum ada pesanan.</Text>}
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>}
      {/* TripId sets trip identifier sent to the backend. done sets callback after a successful submission. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {manage && duringTrip && trip.status === 'live' && <CheckinForm tripId={trip.id} done={() => state.refresh(true)} />}
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.heading}>Riwayat lokasi</Text>
      {/* Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection. */}
      {point ? <>
        {/* Selected sets ids whose selected styling is displayed. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <CheckinMap checkins={trip.checkins} selected={point} />
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <View style={styles.card}>
          {/* Path sets server image path. label sets field label. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Photo path={point.photo} label="Selfie check-in" />
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.text}>{point.note} · {point.created_at}</Text>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.muted}>Akurasi {Math.round(point.accuracy)} m</Text>
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>
        {/* Key sets identity used for React reconciliation. title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        {trip.checkins.map(item => <Button key={item.id} title={item.note + ' · ' + item.created_at}
          // Secondary sets whether the quieter button style is used. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
          secondary={item.id !== point.id} onPress={() => setSelected(item.id)} />)}
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      </> : <Text style={styles.muted}>Belum ada check-in.</Text>}
    {/* Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error. */}
    </>}
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </Page>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
