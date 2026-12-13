// Source comment. Editing it updates the explanation only.
// Translate app actions to PHP requests and persist login. Changing action names, payload keys or response types requires matching the PHP contract.

// Imports bindings from @react-native-async-storage/async-storage. Changing the module or bindings must match the library’s exports and SDK version.
import AsyncStorage from '@react-native-async-storage/async-storage';
// Imports bindings from expo-secure-store. Changing the module or bindings must match the library’s exports and SDK version.
import * as SecureStore from 'expo-secure-store';
// Imports bindings from react-native. Changing the module or bindings must match the library’s exports and SDK version.
import { Platform } from 'react-native';

// Selects the API base URL and strips trailing separators in the client. Changing it routes accounts and data to a different server. Public Expo variables are bundled into the client.
export const baseUrl = (process.env.EXPO_PUBLIC_API_BASE_URL || 'https://ubaya.fun/react/160423172').replace(/\/+$/, '');
// Declares the Role compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Role = 'penitip' | 'jastiper';
// Declares the User compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type User = { id: number; name: string; email: string };
// Declares the Session compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Session = { token: string; user: User; role: Role };
// Declares the Category compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Category = { id: number; name: string };
// Declares the Review compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Review = { id: number; buyer_name: string; comment: string; rating: number };
// Declares the Product compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Product = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  id: number; trip_id: number; owner_id: number; name: string; trip_name: string; photo: string;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  description: string; price: number; stock: number; favorite: number; categories: Category[];
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  reviews?: Review[];
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};
// Declares the Checkin compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Checkin = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  id: number; latitude: number; longitude: number; accuracy: number; photo: string; note: string; created_at: string;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};
// Declares the Request compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Request = { id: number; name: string; description: string; buyer_name: string; status: string };
// Declares the Trip compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Trip = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  id: number; owner_id: number; owner_name: string; name: string; destination: string;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  departure: string; return_date: string; status: string;
  // Sets product rows shown in the grid. Changing the value affects the component or operation that receives this option.
  products: Product[]; checkins: Checkin[]; requests: Request[];
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  summary?: { product_id: number; name: string; quantity: number; total: number }[];
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};
// Declares the CartItem compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type CartItem = Product & { quantity: number };
// Declares the OrderItem compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type OrderItem = { product_id: number; name: string; quantity: number; price: number };
// Declares the Order compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Order = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  id: number; trip_name: string; buyer_name: string; seller_name: string; total: number; status: string;
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  rating: number | null; items?: OrderItem[] | null;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};
// Declares the Wallet compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Wallet = { balance: number; ledger: { id: number; amount: number; description: string; created_at: string }[] };
// Declares the Notice compile-time contract. Changing its fields changes what TypeScript accepts and should reflect the API response.
export type Notice = { id: number; message: string; is_read: number; created_at: string };

// Source comment. Editing it updates the explanation only.
// SecureStore keys hanya boleh berisi huruf, angka, titik, tanda hubung, dan underscore.
// Source comment. Editing it updates the explanation only.
// Gunakan key tetap yang aman; jangan gabungkan URL API karena URL mengandung ':' dan '/'.
// Names the native SecureStore slot. Renaming it signs out native users unless migrated. The fixed slot is shared between API base URLs, which can surface a stale token after changing servers.
const secureStorageKey = 'jastipgo_session_v1';
// Namespaces the AsyncStorage slot by API base URL. Renaming it without migration hides previously saved sessions for that server.
const legacyStorageKey = 'jastipgo.session:' + baseUrl;

// Source comment. Editing it updates the explanation only.
// Android menggunakan SharedPreferences terenkripsi melalui Expo SecureStore.
// Source comment. Editing it updates the explanation only.
// iOS menggunakan Keychain. Web tetap menggunakan AsyncStorage.
// Defines readStoredSession. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
async function readStoredSession() {
  // getItem loads data for the supplied local storage key. Changing its input, options or callback changes the corresponding result.
  if (Platform.OS === 'web') return AsyncStorage.getItem(legacyStorageKey);

  // getItemAsync reads the named native secure storage entry. Changing its input, options or callback changes the corresponding result.
  const secureValue = await SecureStore.getItemAsync(secureStorageKey);
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (secureValue) return secureValue;

  // Source comment. Editing it updates the explanation only.
  // Migrasi satu kali dari sesi lama di AsyncStorage.
  // Source comment. Editing it updates the explanation only.
  // Legacy key boleh mengandung URL karena hanya dipakai oleh AsyncStorage, bukan SecureStore.
  // getItem loads data for the supplied local storage key. Changing its input, options or callback changes the corresponding result.
  const legacyValue = await AsyncStorage.getItem(legacyStorageKey);
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (legacyValue) {
    // setItemAsync writes the named native secure storage entry. Changing its input, options or callback changes the corresponding result.
    await SecureStore.setItemAsync(secureStorageKey, legacyValue);
    // removeItem deletes the local storage entry under the supplied key. Changing its input, options or callback changes the corresponding result.
    await AsyncStorage.removeItem(legacyStorageKey);
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return legacyValue;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines restoreSession. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export async function restoreSession(): Promise<Session | null> {
  // Assigns saved from the expression shown. Edits change the value passed to later logic in this scope.
  const saved = await readStoredSession();
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (!saved) return null;

  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  try {
    // parse decodes stored or returned JSON. Changing its input, options or callback changes the corresponding result.
    const value = JSON.parse(saved);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (
      // Assigns token from the expression shown. Edits change the value passed to later logic in this scope.
      typeof value.token === 'string' &&
      // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
      value.user?.id &&
      // includes tests whether the list contains the supplied value. Changing its input, options or callback changes the corresponding result.
      ['penitip', 'jastiper'].includes(value.role)
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    ) {
      // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
      return value as Session;
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
  // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
  } catch {
    // Source comment. Editing it updates the explanation only.
    // Data sesi yang tidak valid akan dibersihkan.
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Executes this asynchronous operation. Awaiting it waits for completion, and removing the wait can change request ordering and error handling.
  await saveSession(null);
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return null;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines saveSession. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export async function saveSession(session: Session | null) {
  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (Platform.OS === 'web') {
    // setItem stores the serialized value under the supplied key. Changing its input, options or callback changes the corresponding result.
    if (session) await AsyncStorage.setItem(legacyStorageKey, JSON.stringify(session));
    // removeItem deletes the local storage entry under the supplied key. Changing its input, options or callback changes the corresponding result.
    else await AsyncStorage.removeItem(legacyStorageKey);
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return;
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }

  // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
  if (session) {
    // setItemAsync writes the named native secure storage entry. Changing its input, options or callback changes the corresponding result.
    await SecureStore.setItemAsync(secureStorageKey, JSON.stringify(session));
    // removeItem deletes the local storage entry under the supplied key. Changing its input, options or callback changes the corresponding result.
    await AsyncStorage.removeItem(legacyStorageKey);
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  } else {
    // deleteItemAsync removes the named native secure storage entry. Changing its input, options or callback changes the corresponding result.
    await SecureStore.deleteItemAsync(secureStorageKey);
    // removeItem deletes the local storage entry under the supplied key. Changing its input, options or callback changes the corresponding result.
    await AsyncStorage.removeItem(legacyStorageKey);
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
export class ApiError extends Error {
  // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
  constructor(message: string, readonly status: number) { super(message); }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines request. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export async function request<T>(session: Session | null, action: string, values: object = {}): Promise<T> {
  // Assigns controller from the expression shown. Edits change the value passed to later logic in this scope.
  const controller = new AbortController();
  // Aborts requests after 30 seconds. Increasing the timeout tolerates slower servers but keeps the pending UI active longer.
  const timeout = setTimeout(() => controller.abort(), 30_000);
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  try {
    // Assigns response from the expression shown. Edits change the value passed to later logic in this scope.
    const response = await fetch(baseUrl + (action === 'upload' ? '/uploadimage.php' : '/api.php'), {
      // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
      method: 'POST',
      // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
      signal: controller.signal,
      // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
      headers: {
        // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
        'Content-Type': 'application/json',
        // Passes or reads the bearer token used to identify the caller. Changing the header or token format must be coordinated across the client, web server and PHP.
        ...(session ? { Authorization: 'Bearer ' + session.token, 'X-Role': session.role } : {}),
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      },
      // stringify serializes the value to JSON. Changing its input, options or callback changes the corresponding result.
      body: JSON.stringify({ action, ...values }),
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    });
    // Assigns body from the expression shown. Edits change the value passed to later logic in this scope.
    const body = await response.json().catch(() => null);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!response.ok || body?.result !== 'success') {
      // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
      throw new ApiError(body?.message || 'Respons server tidak valid. Periksa alamat API.', response.status);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return body.data;
  // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
  } catch (error) {
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (error instanceof ApiError) throw error;
    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
    throw new ApiError('Tidak dapat terhubung ke server. Coba lagi.', 0);
  // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
  } finally {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    clearTimeout(timeout);
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Assigns photoUrl from the expression shown. Edits change the value passed to later logic in this scope.
export const photoUrl = (path: string) => baseUrl + '/image.php?path=' + encodeURIComponent(path);
// Formats date or currency according to the configured locale. Changing it changes display or date comparison, while API prices remain numeric.
export const money = (value: number) => 'Rp' + Number(value).toLocaleString('id-ID');
// Assigns message from the expression shown. Edits change the value passed to later logic in this scope.
export const message = (error: unknown) => error instanceof Error ? error.message : 'Permintaan gagal.';
// Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
export const statusLabels: Record<string, string> = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  open: 'Dibuka', live: 'Sedang berlangsung', finished: 'Trip selesai', paid: 'Dibayar',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  purchased: 'Dibeli', delivered: 'Diserahkan', completed: 'Selesai', pending: 'Menunggu',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  approved: 'Disetujui', rejected: 'Ditolak',
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};
