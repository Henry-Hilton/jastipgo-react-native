// Source comment. Editing it updates the explanation only.
// Own shared screen styling and request state. Style edits affect all callers, and changing focus or retry handling affects data freshness.

// Imports bindings from react. Changing the module or bindings must match the library’s exports and SDK version.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
// Imports bindings from expo-router. Changing the module or bindings must match the library’s exports and SDK version.
import { useFocusEffect } from 'expo-router';
// Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
import {
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  ActivityIndicator,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  Image,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  Pressable,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  ScrollView,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  StyleSheet,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  Text,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  TextInput,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  View,
  // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
  type TextInputProps,
// Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
} from 'react-native';
// Imports bindings from ./api. Changing these bindings changes which components or helpers are available in this file.
import { message, photoUrl } from './api';

// Assigns colors from the expression shown. Edits change the value passed to later logic in this scope.
export const colors = {
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  ink: '#182720',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  muted: '#6B7C73',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  green: '#176B4B',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  greenDark: '#10583D',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  pale: '#EAF3ED',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  paper: '#F6F8F6',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  white: '#FFFFFF',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  line: '#E1E9E3',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  red: '#B42318',
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  redPale: '#FDECEC',
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
};

// Assigns styles from the expression shown. Edits change the value passed to later logic in this scope.
export const styles = StyleSheet.create({
  // Controls share of available flex space, fill color. Changing these values affects each component using this style.
  page: { flex: 1, backgroundColor: colors.paper },
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  content: {
    // Controls left and right inner space. Changing these values affects each component using this style.
    paddingHorizontal: 18,
    // Controls space above the content. Changing these values affects each component using this style.
    paddingTop: 16,
    // Controls space below the content. Changing these values affects each component using this style.
    paddingBottom: 34,
    // Controls space between children. Changing these values affects each component using this style.
    gap: 16,
    // Controls horizontal size. Changing these values affects each component using this style.
    width: '100%',
    // Controls width cap on larger screens. Changing these values affects each component using this style.
    maxWidth: 900,
    // Controls alignment of this element across the parent. Changing these values affects each component using this style.
    alignSelf: 'center',
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  },
  // Controls type weight, text size, height reserved per text line, foreground color, spacing between characters. Changing these values affects each component using this style.
  title: { fontWeight: '800', fontSize: 27, lineHeight: 34, color: colors.ink, letterSpacing: -0.5 },
  // Controls type weight, text size, height reserved per text line, foreground color. Changing these values affects each component using this style.
  heading: { fontWeight: '700', fontSize: 18, lineHeight: 24, color: colors.ink },
  // Controls foreground color, text size, height reserved per text line. Changing these values affects each component using this style.
  text: { color: colors.ink, fontSize: 14, lineHeight: 21 },
  // Controls foreground color, text size, height reserved per text line. Changing these values affects each component using this style.
  muted: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  // Controls foreground color, text size, height reserved per text line. Changing these values affects each component using this style.
  error: { color: colors.red, fontSize: 13, lineHeight: 19 },
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  card: {
    // Controls fill color. Changing these values affects each component using this style.
    backgroundColor: colors.white,
    // Controls corner rounding. Changing these values affects each component using this style.
    borderRadius: 18,
    // Controls outline thickness. Changing these values affects each component using this style.
    borderWidth: 1,
    // Controls outline color. Changing these values affects each component using this style.
    borderColor: colors.line,
    // Controls inner space on every side. Changing these values affects each component using this style.
    padding: 15,
    // Controls space between children. Changing these values affects each component using this style.
    gap: 10,
    // Controls shadow tint. Changing these values affects each component using this style.
    shadowColor: '#183629',
    // Controls horizontal and vertical shadow displacement, horizontal size, vertical size. Changing these values affects each component using this style.
    shadowOffset: { width: 0, height: 2 },
    // Controls shadow transparency. Changing these values affects each component using this style.
    shadowOpacity: 0.045,
    // Controls shadow blur. Changing these values affects each component using this style.
    shadowRadius: 8,
    // Controls Android shadow depth. Changing these values affects each component using this style.
    elevation: 1,
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  },
  // Controls axis used to place children, whether items move onto a new row, cross-axis alignment of children, space between children. Changing these values affects each component using this style.
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  // Controls axis used to place children, whether items move onto a new row, distribution of children along the main axis, space between children. Changing these values affects each component using this style.
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  input: {
    // Controls minimum height and tap target. Changing these values affects each component using this style.
    minHeight: 48,
    // Controls left and right inner space. Changing these values affects each component using this style.
    paddingHorizontal: 14,
    // Controls top and bottom inner space. Changing these values affects each component using this style.
    paddingVertical: 11,
    // Controls outline color. Changing these values affects each component using this style.
    borderColor: colors.line,
    // Controls outline thickness. Changing these values affects each component using this style.
    borderWidth: 1,
    // Controls corner rounding. Changing these values affects each component using this style.
    borderRadius: 12,
    // Controls fill color. Changing these values affects each component using this style.
    backgroundColor: colors.white,
    // Controls foreground color. Changing these values affects each component using this style.
    color: colors.ink,
    // Controls text size. Changing these values affects each component using this style.
    fontSize: 15,
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  },
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  button: {
    // Controls minimum height and tap target. Changing these values affects each component using this style.
    minHeight: 44,
    // Controls corner rounding. Changing these values affects each component using this style.
    borderRadius: 12,
    // Controls distribution of children along the main axis. Changing these values affects each component using this style.
    justifyContent: 'center',
    // Controls cross-axis alignment of children. Changing these values affects each component using this style.
    alignItems: 'center',
    // Controls fill color. Changing these values affects each component using this style.
    backgroundColor: colors.green,
    // Controls left and right inner space. Changing these values affects each component using this style.
    paddingHorizontal: 16,
    // Controls top and bottom inner space. Changing these values affects each component using this style.
    paddingVertical: 10,
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  },
  // Controls foreground color, type weight, text size. Changing these values affects each component using this style.
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 13 },
  // Controls fill color, outline thickness, outline color. Changing these values affects each component using this style.
  buttonSecondary: { backgroundColor: colors.pale, borderWidth: 1, borderColor: '#D9E9DE' },
  // Controls foreground color. Changing these values affects each component using this style.
  buttonSecondaryText: { color: colors.greenDark },
  // Controls horizontal size, width divided by height, corner rounding, fill color. Changing these values affects each component using this style.
  image: { width: '100%', aspectRatio: 1.45, borderRadius: 13, backgroundColor: colors.pale },
  // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
  productCard: {
    // Controls horizontal size. Changing these values affects each component using this style.
    width: '48.3%',
    // Controls fill color. Changing these values affects each component using this style.
    backgroundColor: colors.white,
    // Controls corner rounding. Changing these values affects each component using this style.
    borderRadius: 16,
    // Controls outline thickness. Changing these values affects each component using this style.
    borderWidth: 1,
    // Controls outline color. Changing these values affects each component using this style.
    borderColor: colors.line,
    // Controls inner space on every side. Changing these values affects each component using this style.
    padding: 9,
    // Controls space between children. Changing these values affects each component using this style.
    gap: 7,
    // Controls whether contents outside bounds are visible. Changing these values affects each component using this style.
    overflow: 'hidden',
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  },
  // Controls horizontal size, width divided by height, corner rounding, fill color. Changing these values affects each component using this style.
  productImage: { width: '100%', aspectRatio: 1, borderRadius: 11, backgroundColor: colors.pale },
  // Controls foreground color, text size, height reserved per text line, type weight. Changing these values affects each component using this style.
  productName: { color: colors.ink, fontSize: 14, lineHeight: 19, fontWeight: '700' },
  // Controls foreground color, text size, type weight. Changing these values affects each component using this style.
  price: { color: colors.greenDark, fontSize: 15, fontWeight: '800' },
  // Controls corner rounding, left and right inner space, top and bottom inner space, fill color, outline thickness, outline color. Changing these values affects each component using this style.
  chip: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line },
  // Controls fill color, outline color. Changing these values affects each component using this style.
  chipSelected: { backgroundColor: colors.pale, borderColor: '#BBD9C5' },
  // Controls text size, type weight, foreground color. Changing these values affects each component using this style.
  chipText: { fontSize: 12, fontWeight: '600', color: colors.muted },
  // Controls foreground color. Changing these values affects each component using this style.
  chipTextSelected: { color: colors.greenDark },
  // Controls fill color, outline thickness, outline color, corner rounding, inner space on every side, cross-axis alignment of children, space between children. Changing these values affects each component using this style.
  emptyBox: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 22, alignItems: 'center', gap: 7 },
  // Controls foreground color, text size, type weight. Changing these values affects each component using this style.
  emptyTitle: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  // Controls fill color, corner rounding, inner space on every side, space between children, outline thickness, outline color. Changing these values affects each component using this style.
  brandPanel: { backgroundColor: colors.pale, borderRadius: 20, padding: 20, gap: 8, borderWidth: 1, borderColor: '#DCEBE1' },
  // Controls text size, height reserved per text line, type weight, foreground color, spacing between characters. Changing these values affects each component using this style.
  brandTitle: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: colors.greenDark, letterSpacing: -0.6 },
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
});

// Defines Page. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function Page({ title, children }: { title: string; children: ReactNode }) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Style sets visual and layout rules applied to the element. contentContainerStyle sets styles for the children inside the scroll area. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      {/* AccessibilityRole sets semantic role exposed to assistive technology. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {/* Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition. */}
      {children}
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </ScrollView>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines Button. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function Button({ title, onPress, disabled, secondary }: {
  // Sets heading or button text. Changing the value affects the component or operation that receives this option.
  title: string; onPress: () => void; disabled?: boolean; secondary?: boolean;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties.
    <Pressable
      // AccessibilityRole sets semantic role exposed to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      accessibilityRole="button"
      // AccessibilityState sets state announced to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      accessibilityState={{ disabled }}
      // Disabled sets condition preventing repeated or disallowed presses. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      disabled={disabled}
      // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      style={({ pressed }) => [
        // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
        styles.button,
        // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
        secondary && styles.buttonSecondary,
        // Controls visibility of the element. Changing these values affects each component using this style.
        disabled && { opacity: 0.5 },
        // Controls visibility of the element, visual geometry without relaying out siblings. Changing these values affects each component using this style.
        pressed && !disabled && { opacity: 0.82, transform: [{ scale: 0.99 }] },
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      ]}
      // OnPress sets handler which runs when the element is activated. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      onPress={onPress}
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    >
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>{title}</Text>
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </Pressable>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines Field. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    <View style={{ gap: 6 }}>
      {/* Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      <Text style={styles.muted}>{label}</Text>
      {/* Creates the named JSX element. Replacing it changes its behavior or layout and may require different properties. */}
      <TextInput
        // AccessibilityLabel sets name announced to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        accessibilityLabel={label}
        // PlaceholderTextColor sets placeholder color. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        placeholderTextColor="#89978F"
        // SelectionColor sets text selection and cursor tint. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        selectionColor={colors.green}
        // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
        {...props}
        // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
        style={[styles.input, props.multiline && { minHeight: 96, textAlignVertical: 'top' }]}
      // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
      />
    {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
    </View>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines Photo. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function Photo({ path, label }: { path: string; label: string }) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return path
    // AccessibilityLabel sets name announced to assistive technology. source sets image resource and URI. style sets visual and layout rules applied to the element. resizeMode sets how an image is fitted or cropped. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    ? <Image accessibilityLabel={label} source={{ uri: photoUrl(path) }} style={styles.image} resizeMode="cover" />
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    : null;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines Feedback. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function Feedback({ error, loading }: { error?: string; loading?: boolean }) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return (
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    <>
      {/* Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch. */}
      {loading && <ActivityIndicator color={colors.green} size="small" />}
      {/* AccessibilityLiveRegion sets when screen readers announce updates. style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
      {!!error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
    {/* Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error. */}
    </>
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  );
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Controls request polling while the screen is focused. Shortening the interval makes updates arrive faster but increases API traffic.
export function useData<T>(load: () => Promise<T>, pollMs?: number) {
  // Creates the data state and its setData updater. Changing the initializer changes the first render and can affect form defaults.
  const [data, setData] = useState<T>();
  // Creates the error state and its setError updater. Changing the initializer changes the first render and can affect form defaults.
  const [error, setError] = useState('');
  // Creates the loading state and its setLoading updater. Changing the initializer changes the first render and can affect form defaults.
  const [loading, setLoading] = useState(true);
  // useRef holds a mutable value across renders without triggering one. Changing its input, options or callback changes the corresponding result.
  const sequence = useRef(0);
  // useCallback reuses a callback until a dependency changes. Changing its input, options or callback changes the corresponding result.
  const refresh = useCallback(async (quiet = false) => {
    // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
    const id = ++sequence.current;
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!quiet) setLoading(true);
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    try {
      // Assigns result from the expression shown. Edits change the value passed to later logic in this scope.
      const result = await load();
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (id === sequence.current) { setData(result); setError(''); }
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    } catch (err) {
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (id === sequence.current) setError(message(err));
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    } finally {
      // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
      if (id === sequence.current) setLoading(false);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
  // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
  }, [load]);
  // useCallback reuses a callback until a dependency changes. Changing its input, options or callback changes the corresponding result.
  useFocusEffect(useCallback(() => {
    // refresh fetches the current screen data again. Changing its input, options or callback changes the corresponding result.
    void refresh();
    // Controls request polling while the screen is focused. Shortening the interval makes updates arrive faster but increases API traffic.
    const timer = pollMs ? setInterval(() => { void refresh(true); }, pollMs) : undefined;
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return () => { if (timer) clearInterval(timer); sequence.current++; };
  // Controls request polling while the screen is focused. Shortening the interval makes updates arrive faster but increases API traffic.
  }, [refresh, pollMs]));
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return { data, error, loading, refresh };
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines useAction. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export function useAction() {
  // Creates the busy state and its setBusy updater. Changing the initializer changes the first render and can affect form defaults.
  const [busy, setBusy] = useState(false);
  // Creates the error state and its setError updater. Changing the initializer changes the first render and can affect form defaults.
  const [error, setError] = useState('');
  // useRef holds a mutable value across renders without triggering one. Changing its input, options or callback changes the corresponding result.
  const pending = useRef(false);
  // useRef holds a mutable value across renders without triggering one. Changing its input, options or callback changes the corresponding result.
  const mounted = useRef(true);
  // Assigns current from the expression shown. Edits change the value passed to later logic in this scope.
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  // Defines run. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
  async function run(work: () => Promise<void>) {
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (pending.current) return;
    // Assigns current from the expression shown. Edits change the value passed to later logic in this scope.
    pending.current = true;
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setBusy(true);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    setError('');
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    try { await work(); }
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    catch (err) { if (mounted.current) setError(message(err)); }
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    finally { pending.current = false; if (mounted.current) setBusy(false); }
  // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
  }
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return { busy, error, run };
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
