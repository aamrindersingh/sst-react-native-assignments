import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const category = categories.find((item) => item.id === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'The cart is coming soon.');
  };

  if (!category) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.title}>Category not found</Text>
        <Text style={styles.body}>There is no category with the id "{id}".</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const categoryProducts = products.filter((product) => product.categoryId === id);

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <FlatList
        style={styles.screen}
        contentContainerStyle={styles.content}
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nothing on this shelf yet. New {category.name.toLowerCase()} will land soon.
          </Text>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f7f2' },
  content: { padding: 16 },
  row: { justifyContent: 'space-between' },
  header: { marginBottom: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f4f7f2' },
  title: { fontSize: 22, fontWeight: '800', color: '#14532d' },
  count: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  body: { fontSize: 15, color: '#374151', marginTop: 8, textAlign: 'center' },
  empty: { fontSize: 15, color: '#374151', textAlign: 'center', marginTop: 40, lineHeight: 22 },
  button: { marginTop: 18, backgroundColor: '#14532d', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 20 },
  buttonText: { color: '#ffffff', fontWeight: '700' },
});
