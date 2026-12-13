// Source comment. Editing it updates the explanation only.
// Submit trip, product, request and check-in data. Changing client limits changes feedback or upload size, while PHP still validates submissions.

// Imports bindings from expo-image-picker. Changing the module or bindings must match the library’s exports and SDK version.
import * as ImagePicker from 'expo-image-picker';
// Imports bindings from expo-image-manipulator. Changing the module or bindings must match the library’s exports and SDK version.
import * as ImageManipulator from 'expo-image-manipulator';
// Imports bindings from expo-location. Changing the module or bindings must match the library’s exports and SDK version.
import * as Location from 'expo-location';
// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useState } from 'react';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Modal, Platform, Pressable, Text, View } from 'react-native';
// Imports bindings from ./api. Changing these bindings changes which components or helpers are available in this file.
import type { Category, Product, Request, Trip } from './api';
// Imports bindings from ./products. Changing these bindings changes which components or helpers are available in this file.
import { Categories } from './products';
// Imports bindings from ./session. Changing these bindings changes which components or helpers are available in this file.
import { useSession } from './session';
// Imports bindings from ./ui. Changing these bindings changes which components or helpers are available in this file.
import { Button, colors, Feedback, Field, Photo, styles, useAction } from './ui';

// Defines numberField. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function numberField(value: string, label: string, min: number, max = 2147483647) {
  // Assigns number from the expression shown. Edits change the value passed to later logic in this scope.
  const number = Number(value);
  // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
  if (!/^\d+$/.test(value.trim()) || !Number.isSafeInteger(number) || number < min || number > max) {
    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
    throw new Error(label + ' di luar batas yang diizinkan.');
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return number;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines choosePhoto. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
async function choosePhoto(camera: boolean, front = false) {
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (camera && Platform.OS !== 'web' && !(await ImagePicker.requestCameraPermissionsAsync()).granted) {
    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
    throw new Error('Izin kamera diperlukan.');
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Assigns ImagePickerOptions from the expression shown. Edits change the value passed to later logic in this scope.
  const options: ImagePicker.ImagePickerOptions = {
    // Sets media types selectable in the picker. Changing the value affects the component or operation that receives this option.
    mediaTypes: ['images'],
    // Sets whether to return encoded image data. Changing the value affects the component or operation that receives this option.
    base64: false,
    // Sets quality of the unprocessed picker result. Changing the value affects the component or operation that receives this option.
    quality: 1,
    // Sets whether the picker offers crop/edit controls. Changing the value affects the component or operation that receives this option.
    allowsEditing: true,
    // Sets front or back camera selected. Changing the value affects the component or operation that receives this option.
    cameraType: front ? ImagePicker.CameraType.front : ImagePicker.CameraType.back,
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  };
  // launchCameraAsync opens the camera with the supplied picker options. Changing its input, options or callback changes the corresponding result.
  const result = await (camera ? ImagePicker.launchCameraAsync(options) : ImagePicker.launchImageLibraryAsync(options));
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (result.canceled) return null;

  // Assigns asset from the expression shown. Edits change the value passed to later logic in this scope.
  const asset = result.assets[0];
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (!asset?.uri || !asset.width || !asset.height) throw new Error('Foto tidak dapat dibaca.');

  // Source comment. Editing it updates the explanation only.
  // Batasi sisi terpanjang menjadi 1600 px agar selalu di bawah batas backend
  // Source comment. Editing it updates the explanation only.
  // 4096 px dan 16 megapiksel. Foto juga dikonversi menjadi JPEG agar formatnya
  // Source comment. Editing it updates the explanation only.
  // konsisten, termasuk foto dari perangkat yang menghasilkan HEIC.
  // Scales the longest image side to at most 1600 pixels while keeping smaller images at their original size. Raising the cap produces larger uploads.
  const ratio = Math.min(1, 1600 / Math.max(asset.width, asset.height));
  // max uses the largest supplied value. Changing its input, options or callback changes the corresponding result.
  const width = Math.max(1, Math.round(asset.width * ratio));
  // max uses the largest supplied value. Changing its input, options or callback changes the corresponding result.
  const height = Math.max(1, Math.round(asset.height * ratio));

  // manipulateAsync runs the resize on the asset URI and encodes its output. Changing its input, options or callback changes the corresponding result.
  const resized = await ImageManipulator.manipulateAsync(
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    asset.uri,
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    [{ resize: { width, height } }],
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    {
      // Sets JPEG quality, which trades file size for detail. Changing the value affects the component or operation that receives this option.
      compress: 0.75,
      // Encodes all images as JPEG for server compatibility. Changing the format must match what PHP accepts, and JPEG drops transparency.
      format: ImageManipulator.SaveFormat.JPEG,
      // Sets whether to return encoded image data. Changing the value affects the component or operation that receives this option.
      base64: true,
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );

  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (!resized.base64) throw new Error('Foto gagal diproses. Silakan ambil foto ulang.');
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return resized.base64;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines TripForm. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function TripForm({ trip, done, cancel }: { trip?: Trip; done: (id: number) => Promise<void>; cancel: () => void }) {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call } = useSession();
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the name state and its setName updater. Changing the initializer changes the first render and can affect form defaults.
  const [name, setName] = useState(trip?.name || '');
  // Creates the destination state and its setDestination updater. Changing the initializer changes the first render and can affect form defaults.
  const [destination, setDestination] = useState(trip?.destination || '');
  // Creates the departure state and its setDeparture updater. Changing the initializer changes the first render and can affect form defaults.
  const [departure, setDeparture] = useState(trip?.departure || '');
  // Creates the returnDate state and its setReturnDate updater. Changing the initializer changes the first render and can affect form defaults.
  const [returnDate, setReturnDate] = useState(trip?.return_date || '');
  // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <View style={styles.card}>
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.heading}>{trip ? 'Edit trip' : 'Buka trip'}</Text>
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Nama trip" value={name} onChangeText={setName} maxLength={150} />
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Destinasi" value={destination} onChangeText={setDestination} maxLength={150} />
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. placeholder sets suggested text when an input is empty. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Berangkat (YYYY-MM-DD)" value={departure} onChangeText={setDeparture} placeholder="YYYY-MM-DD" maxLength={10} />
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. placeholder sets suggested text when an input is empty. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Kembali (YYYY-MM-DD)" value={returnDate} onChangeText={setReturnDate} placeholder="YYYY-MM-DD" maxLength={10} />
    {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback error={action.error} loading={action.busy} />
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <View style={styles.row}>
      {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title="Simpan trip" disabled={action.busy} onPress={() => void action.run(async () => {
        // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
        if (!name.trim() || !destination.trim()) throw new Error('Isi nama trip dan destinasi.');
        // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
        if (![departure, returnDate].every(date => /^\d{4}-\d{2}-\d{2}$/.test(date)) || returnDate < departure) {
          // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
          throw new Error('Periksa tanggal berangkat dan kembali.');
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }
        // Calls the PHP API to create or edit a trip owned by the seller. Change the action or argument names only with the corresponding PHP handler.
        const result = await call<{ id: number }>('save_trip', { id: trip?.id, name: name.trim(), destination: destination.trim(), departure, return_date: returnDate });
        // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
        await done(result.id);
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      })} />
      {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title="Batal" secondary disabled={action.busy} onPress={cancel} />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </View>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines RequestForm. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function RequestForm({ tripId, done }: { tripId: number; done: () => Promise<void> }) {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call } = useSession();
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the name state and its setName updater. Changing the initializer changes the first render and can affect form defaults.
  const [name, setName] = useState('');
  // Creates the description state and its setDescription updater. Changing the initializer changes the first render and can affect form defaults.
  const [description, setDescription] = useState('');
  // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <View style={styles.card}>
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.heading}>Ajukan request</Text>
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Nama barang" value={name} onChangeText={setName} maxLength={150} />
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Deskripsi" value={description} onChangeText={setDescription} maxLength={5000} multiline />
    {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback error={action.error} loading={action.busy} />
    {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Button title="Kirim request" disabled={action.busy} onPress={() => void action.run(async () => {
      // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
      if (!name.trim() || !description.trim()) throw new Error('Isi nama dan deskripsi barang.');
      // Calls the PHP API to send a buyer request to a seller. Change the action or argument names only with the corresponding PHP handler.
      await call('request', { trip_id: tripId, name: name.trim(), description: description.trim() });
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      setName(''); setDescription('');
      // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
      await done();
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    })} />
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </View>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines ProductForm. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function ProductForm({ tripId, product, approval, categories, done, cancel }: {
  // Sets trip identifier sent to the backend. Changing the value affects the component or operation that receives this option.
  tripId: number; product?: Product; approval?: Request; categories: Category[]; done: () => Promise<void>; cancel: () => void;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}) {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call } = useSession();
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the name state and its setName updater. Changing the initializer changes the first render and can affect form defaults.
  const [name, setName] = useState(product?.name || '');
  // Creates the description state and its setDescription updater. Changing the initializer changes the first render and can affect form defaults.
  const [description, setDescription] = useState(product?.description || '');
  // Creates the price state and its setPrice updater. Changing the initializer changes the first render and can affect form defaults.
  const [price, setPrice] = useState(product ? String(product.price) : '');
  // Creates the stock state and its setStock updater. Changing the initializer changes the first render and can affect form defaults.
  const [stock, setStock] = useState(product ? String(product.stock) : '');
  // Creates the photo state and its setPhoto updater. Changing the initializer changes the first render and can affect form defaults.
  const [photo, setPhoto] = useState(product?.photo || '');
  // Creates the selected state and its setSelected updater. Changing the initializer changes the first render and can affect form defaults.
  const [selected, setSelected] = useState(product?.categories.map(category => Number(category.id)) || []);
  // Creates the sheet state and its setSheet updater. Changing the initializer changes the first render and can affect form defaults.
  const [sheet, setSheet] = useState(false);
  // Defines pick. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  function pick(camera: boolean) {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setSheet(false);
    // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
    void action.run(async () => {
      // Assigns image from the expression shown. Edits change the value passed to later logic in this scope.
      const image = await choosePhoto(camera);
      // Calls the PHP API to save validated image bytes as a PNG. Change the action or argument names only with the corresponding PHP handler.
      if (image) setPhoto((await call<{ path: string }>('upload', { image })).path);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    });
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }
  // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <View style={styles.card}>
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.heading}>{approval ? 'Setujui ' + approval.name : product ? 'Edit barang' : 'Tambah barang'}</Text>
    {/* Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch. */}
    {!approval && <>
      {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Field label="Nama barang" value={name} onChangeText={setName} maxLength={150} />
      {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Field label="Deskripsi" value={description} onChangeText={setDescription} maxLength={5000} multiline />
    {/* Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error. */}
    </>}
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. keyboardType sets keyboard layout offered for input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Harga (Rp)" value={price} onChangeText={setPrice} keyboardType="number-pad" />
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. keyboardType sets keyboard layout offered for input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Stok" value={stock} onChangeText={setStock} keyboardType="number-pad" />
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.muted}>Kategori barang</Text>
    {/* Categories sets category entries rendered as chips. selected sets ids whose selected styling is displayed. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Categories categories={categories} selected={selected}
      // Toggle sets callback that decides how the selected ids change. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      toggle={id => setSelected(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])} />
    {/* Path sets server image path. label sets field label. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Photo path={photo} label="Foto barang" />
    {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Button title={photo ? 'Ganti foto' : 'Pilih foto'} secondary disabled={action.busy} onPress={() => setSheet(true)} />
    {/* Visible sets condition controlling whether the modal is displayed. onRequestClose sets handler for system dismissal. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Modal transparent visible={sheet} animationType="slide" onRequestClose={() => setSheet(false)}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#0007' }}>
        {/* Style sets visual and layout rules applied to the element. onPress sets handler which runs when the element is activated. accessibilityLabel sets name announced to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <Pressable style={{ flex: 1 }} onPress={() => setSheet(false)} accessibilityLabel="Tutup pilihan foto" />
        {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
        <View style={[styles.card, { backgroundColor: colors.white, paddingBottom: 30 }]}>
          {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Text style={styles.heading}>Pilih sumber foto</Text>
          {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title="Kamera" onPress={() => pick(true)} />
          {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title="Galeri" secondary onPress={() => pick(false)} />
          {/* Title sets heading or button text. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
          <Button title="Batal" secondary onPress={() => setSheet(false)} />
        {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
        </View>
      {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
      </View>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </Modal>
    {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback error={action.error} loading={action.busy} />
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <View style={styles.row}>
      {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title={approval ? 'Setujui dan tayangkan' : 'Simpan barang'} disabled={action.busy} onPress={() => void action.run(async () => {
        // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
        if (!approval && (!name.trim() || !description.trim())) throw new Error('Isi nama dan deskripsi barang.');
        // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
        if (!photo) throw new Error('Pilih foto barang.');
        // Assigns values from the expression shown. Edits change the value passed to later logic in this scope.
        const values = { price: numberField(price, 'Harga', 1), stock: numberField(stock, 'Stok', approval ? 1 : 0, 100000), photo, category_ids: selected };
        // Calls the PHP API to accept or reject a trip request and publish approved stock. Change the action or argument names only with the corresponding PHP handler.
        if (approval) await call('review_request', { ...values, id: approval.id, approve: true });
        // Calls the PHP API to create or edit an owned product and update its categories. Change the action or argument names only with the corresponding PHP handler.
        else await call('save_product', { ...values, id: product?.id, trip_id: tripId, name: name.trim(), description: description.trim() });
        // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
        await done();
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      })} />
      {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Button title="Batal" secondary disabled={action.busy} onPress={cancel} />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </View>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines CheckinForm. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function CheckinForm({ tripId, done }: { tripId: number; done: () => Promise<void> }) {
  // Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
  const { call } = useSession();
  // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
  const action = useAction();
  // Creates the note state and its setNote updater. Changing the initializer changes the first render and can affect form defaults.
  const [note, setNote] = useState('');
  // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <View style={styles.card}>
    {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Text style={styles.heading}>Check-in lokasi toko</Text>
    {/* Label sets field label. value sets controlled input value. onChangeText sets handler which receives and stores typed text. maxLength sets maximum characters accepted by the input. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Field label="Catatan lokasi" value={note} onChangeText={setNote} maxLength={200} />
    {/* Error sets message displayed on failure. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Feedback error={action.error} loading={action.busy} />
    {/* Title sets heading or button text. disabled sets condition preventing repeated or disallowed presses. onPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    <Button title="Check-in lokasi saat ini" disabled={action.busy} onPress={() => void action.run(async () => {
      // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
      if (!note.trim()) throw new Error('Isi catatan lokasi.');
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (Platform.OS === 'web') throw new Error('Gunakan aplikasi Android atau iOS untuk mengambil selfie langsung.');
      // Assigns image from the expression shown. Edits change the value passed to later logic in this scope.
      const image = await choosePhoto(true, true);
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (!image) return;
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (!(await Location.requestForegroundPermissionsAsync()).granted) throw new Error('Izin lokasi diperlukan.');
      // getCurrentPositionAsync reads coordinates at the requested accuracy. Changing its input, options or callback changes the corresponding result.
      const { coords, mocked } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      // Rejects simulated location reports where the device detects them. Removing this branch makes simulated check-ins easier to submit.
      if (mocked) throw new Error('Lokasi simulasi tidak dapat digunakan.');
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (coords.accuracy == null) throw new Error('Akurasi GPS belum tersedia. Coba lagi.');
      // Calls the PHP API to save validated image bytes as a PNG. Change the action or argument names only with the corresponding PHP handler.
      const { path } = await call<{ path: string }>('upload', { image });
      // Calls the PHP API to save a verified seller trip’s GPS point and selfie reference. Change the action or argument names only with the corresponding PHP handler.
      await call('checkin', { trip_id: tripId, latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy, note: note.trim(), photo: path });
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      setNote('');
      // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
      await done();
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    })} />
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </View>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
