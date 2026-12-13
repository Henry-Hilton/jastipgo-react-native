// Use the catalog with favorites enabled. Removing the flag returns the regular catalog instead of the signed-in user’s saved items.

import { useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import type { Product } from '@/features/api';
import { ProductGrid } from '@/features/products';
import { useSession } from '@/features/session';
import { Button, Feedback, Page, styles, useData } from '@/features/ui';

export default function Favorites() {
  const { call } = useSession();
  const state = useData(useCallback(() => call<Product[]>('catalog', { favorites: true }), [call]));

  return (
    <SafeAreaView edges={['top']} style={styles.page}>
      <Page title="Favorit">
        <Text style={styles.muted}>Barang yang kamu simpan agar mudah ditemukan kembali.</Text>
        <Feedback loading={state.loading} error={state.error} />
        {!!state.error && <Button title="Muat ulang" secondary onPress={() => void state.refresh()} />}
        {state.data && <ProductGrid products={state.data} />}
      </Page>
    </SafeAreaView>
  );
}
