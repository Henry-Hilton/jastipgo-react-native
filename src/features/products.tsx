// Share category controls and product cards between screens. The parent owns filter state and the router owns navigation.

import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { money, photoUrl, type Category, type Product } from './api';
import { styles } from './ui';

export function Categories({ categories, selected, toggle }: {
  categories: Category[]; selected: number[]; toggle: (id: number) => void;
}) {
  return (
    <View style={styles.row}>
      {categories.map(category => {
        const active = selected.includes(Number(category.id));
        return (
          <Pressable
            key={category.id}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => toggle(Number(category.id))}
            style={[styles.chip, active && styles.chipSelected]}
          >
            <Text style={[styles.chipText, active && styles.chipTextSelected]}>{category.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyTitle}>Belum ada barang</Text>
        <Text style={styles.muted}>Barang dari trip yang tersedia akan muncul di sini.</Text>
      </View>
    );
  }

  return (
    <View style={styles.grid}>
      {products.map(product => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Lihat detail ${product.name}`}
          key={product.id}
          style={({ pressed }) => [styles.productCard, pressed && { opacity: 0.88 }]}
          onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
        >
          {product.photo ? <Image accessibilityLabel={product.name} source={{ uri: photoUrl(product.photo) }} style={styles.productImage} resizeMode="cover" /> : null}
          <Text numberOfLines={2} style={styles.productName}>{product.name}</Text>
          <Text numberOfLines={1} style={styles.muted}>{product.trip_name}</Text>
          <Text style={styles.price}>{money(product.price)}</Text>
          <Text style={styles.muted}>{Number(product.stock) > 0 ? `Stok ${product.stock}` : 'Stok habis'}</Text>
        </Pressable>
      ))}
    </View>
  );
}
