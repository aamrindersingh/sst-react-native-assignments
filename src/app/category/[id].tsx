import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import FloatingCartBar, { CART_BAR_SPACE } from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

type Status = 'loading' | 'error' | 'notfound' | 'ready';
type Row = Product | { id: string; spacer: true };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { totalItems } = useCart();
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState<Category | null>(null);
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    setCategory(null);
    setItems([]);

    async function load() {
      const categoryId = Number(id);
      if (!supabase) {
        setMessage('Supabase is not configured. Copy .env.example to .env and fill in your project values.');
        setStatus('error');
        return;
      }
      if (!Number.isInteger(categoryId)) {
        setStatus('notfound');
        return;
      }
      const [categoryResult, productResult] = await Promise.all([
        supabase.from('category').select('id, name, image').eq('id', categoryId).maybeSingle(),
        supabase
          .from('products')
          .select('id, name, image, category_id, quantity, price')
          .eq('category_id', categoryId)
          .order('name'),
      ]);
      if (!active) return;
      const failure = categoryResult.error ?? productResult.error;
      if (failure) {
        setMessage(failure.message);
        setStatus('error');
        return;
      }
      if (!categoryResult.data) {
        setStatus('notfound');
        return;
      }
      setCategory({ ...categoryResult.data, id: String(categoryResult.data.id) });
      setItems(
        (productResult.data ?? []).map((row) => ({
          ...row,
          id: String(row.id),
          category_id: String(row.category_id),
          price: Number(row.price),
        })),
      );
      setStatus('ready');
    }

    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Category' }} />
        <ActivityIndicator color="#14532d" />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.title}>Could not load products</Text>
        <Text style={styles.body}>{message}</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  if (status === 'notfound' || !category) {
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

  const rows: Row[] = items.length % 2 === 1 ? [...items, { id: 'spacer', spacer: true }] : items;

  return (
    <>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        style={styles.screen}
        contentContainerStyle={[styles.content, { paddingBottom: totalItems > 0 ? CART_BAR_SPACE : 16 }]}
        data={rows}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) =>
          'spacer' in item ? (
            <View style={styles.spacer} />
          ) : (
            <ProductCard product={item} />
          )
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nothing on this shelf yet. New {category.name.toLowerCase()} will land soon.
          </Text>
        }
      />
      <FloatingCartBar />
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f7f2' },
  content: { padding: 16 },
  row: { justifyContent: 'space-between' },
  spacer: { width: '48%' },
  header: { marginBottom: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f4f7f2' },
  title: { fontSize: 22, fontWeight: '800', color: '#14532d' },
  count: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  body: { fontSize: 15, color: '#374151', marginTop: 8, textAlign: 'center' },
  empty: { fontSize: 15, color: '#374151', textAlign: 'center', marginTop: 40, lineHeight: 22 },
  button: { marginTop: 18, backgroundColor: '#14532d', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 20 },
  buttonText: { color: '#ffffff', fontWeight: '700' },
});
