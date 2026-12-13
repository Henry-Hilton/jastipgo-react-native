// Own shared screen styling and request state. Style edits affect all callers, and changing focus or retry handling affects data freshness.

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useFocusEffect } from 'expo-router';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { message, photoUrl } from './api';

export const colors = {
  ink: '#182720',
  muted: '#6B7C73',
  green: '#176B4B',
  greenDark: '#10583D',
  pale: '#EAF3ED',
  paper: '#F6F8F6',
  white: '#FFFFFF',
  line: '#E1E9E3',
  red: '#B42318',
  redPale: '#FDECEC',
};

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 34,
    gap: 16,
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  title: { fontWeight: '800', fontSize: 27, lineHeight: 34, color: colors.ink, letterSpacing: -0.5 },
  heading: { fontWeight: '700', fontSize: 18, lineHeight: 24, color: colors.ink },
  text: { color: colors.ink, fontSize: 14, lineHeight: 21 },
  muted: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  error: { color: colors.red, fontSize: 13, lineHeight: 19 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 15,
    gap: 10,
    shadowColor: '#183629',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.045,
    shadowRadius: 8,
    elevation: 1,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: colors.white,
    color: colors.ink,
    fontSize: 15,
  },
  button: {
    minHeight: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.green,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 13 },
  buttonSecondary: { backgroundColor: colors.pale, borderWidth: 1, borderColor: '#D9E9DE' },
  buttonSecondaryText: { color: colors.greenDark },
  image: { width: '100%', aspectRatio: 1.45, borderRadius: 13, backgroundColor: colors.pale },
  productCard: {
    width: '48.3%',
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 9,
    gap: 7,
    overflow: 'hidden',
  },
  productImage: { width: '100%', aspectRatio: 1, borderRadius: 11, backgroundColor: colors.pale },
  productName: { color: colors.ink, fontSize: 14, lineHeight: 19, fontWeight: '700' },
  price: { color: colors.greenDark, fontSize: 15, fontWeight: '800' },
  chip: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line },
  chipSelected: { backgroundColor: colors.pale, borderColor: '#BBD9C5' },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.muted },
  chipTextSelected: { color: colors.greenDark },
  emptyBox: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 22, alignItems: 'center', gap: 7 },
  emptyTitle: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  brandPanel: { backgroundColor: colors.pale, borderRadius: 20, padding: 20, gap: 8, borderWidth: 1, borderColor: '#DCEBE1' },
  brandTitle: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: colors.greenDark, letterSpacing: -0.6 },
});

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {children}
    </ScrollView>
  );
}

export function Button({ title, onPress, disabled, secondary }: {
  title: string; onPress: () => void; disabled?: boolean; secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        disabled && { opacity: 0.5 },
        pressed && !disabled && { opacity: 0.82, transform: [{ scale: 0.99 }] },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>{title}</Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.muted}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#89978F"
        selectionColor={colors.green}
        {...props}
        style={[styles.input, props.multiline && { minHeight: 96, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

export function Photo({ path, label }: { path: string; label: string }) {
  return path
    ? <Image accessibilityLabel={label} source={{ uri: photoUrl(path) }} style={styles.image} resizeMode="cover" />
    : null;
}

export function Feedback({ error, loading }: { error?: string; loading?: boolean }) {
  return (
    <>
      {loading && <ActivityIndicator color={colors.green} size="small" />}
      {!!error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
    </>
  );
}

export function useData<T>(load: () => Promise<T>, pollMs?: number) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const sequence = useRef(0);
  const refresh = useCallback(async (quiet = false) => {
    const id = ++sequence.current;
    if (!quiet) setLoading(true);
    try {
      const result = await load();
      if (id === sequence.current) { setData(result); setError(''); }
    } catch (err) {
      if (id === sequence.current) setError(message(err));
    } finally {
      if (id === sequence.current) setLoading(false);
    }
  }, [load]);
  useFocusEffect(useCallback(() => {
    void refresh();
    const timer = pollMs ? setInterval(() => { void refresh(true); }, pollMs) : undefined;
    return () => { if (timer) clearInterval(timer); sequence.current++; };
  }, [refresh, pollMs]));
  return { data, error, loading, refresh };
}

export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  async function run(work: () => Promise<void>) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError('');
    try { await work(); }
    catch (err) { if (mounted.current) setError(message(err)); }
    finally { pending.current = false; if (mounted.current) setBusy(false); }
  }
  return { busy, error, run };
}
