import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import FloatingCartBar, { CART_BAR_SPACE } from '@/components/FloatingCartBar';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { totalItems } = useCart();
  const router = useRouter();
  const trimmed = searchQuery.trim();

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      if (!supabase) {
        setError('Supabase is not configured. Copy .env.example to .env and fill in your project values.');
        setLoading(false);
        return;
      }
      const { data, error: requestError } = await supabase
        .from('category')
        .select('id, name, image')
        .order('id');
      if (!active) return;
      if (requestError) {
        setError(requestError.message);
      } else {
        setCategories((data ?? []).map((row) => ({ ...row, id: String(row.id) })));
      }
      setLoading(false);
    }

    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  const openCategory = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.location}>
            <Text style={styles.locationLabel}>Deliver to</Text>
            <Text style={styles.locationText}>Block C, Main Campus</Text>
            <Pressable onPress={() => router.push('/profile')} accessibilityRole="button" accessibilityLabel="Account">
              <Text style={styles.account}>Account</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clear}
              onPress={() => setSearchQuery('')}
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>
        {trimmed.length > 0 && <Text style={styles.preview}>Searching for: {trimmed}</Text>}
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: totalItems > 0 ? CART_BAR_SPACE : 16 }]}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.intro}>
          Everything a student needs between the first lecture and the last
          bus home. Pick a shelf to start browsing.
        </Text>
        {loading && <ActivityIndicator style={styles.status} color="#14532d" />}
        {error && <Text style={styles.errorText}>{error}</Text>}
        {!loading && !error && categories.length === 0 && (
          <Text style={styles.statusText}>No categories yet. Check back soon.</Text>
        )}
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={openCategory} />
          ))}
        </View>
      </ScrollView>
      <FloatingCartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7f2' },
  header: {
    backgroundColor: '#14532d',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  brand: { fontSize: 26, fontWeight: '800', color: '#ffffff' },
  tagline: { fontSize: 14, color: '#bbf7d0', marginTop: 2 },
  location: { alignItems: 'flex-end' },
  locationLabel: { fontSize: 11, color: '#bbf7d0' },
  account: { color: '#ffffff', fontWeight: '700', marginTop: 6, textDecorationLine: 'underline' },
  locationText: { fontSize: 13, fontWeight: '600', color: '#ffffff' },
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  search: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#111827',
  },
  clear: { marginLeft: 8, paddingVertical: 10, paddingHorizontal: 6 },
  clearText: { color: '#ffffff', fontWeight: '600' },
  preview: { color: '#bbf7d0', fontSize: 13, marginTop: 8 },
  content: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#14532d' },
  intro: { fontSize: 14, lineHeight: 20, color: '#374151', marginTop: 6 },
  status: { marginTop: 24 },
  statusText: { marginTop: 24, textAlign: 'center', color: '#374151' },
  errorText: { marginTop: 24, textAlign: 'center', color: '#b91c1c', lineHeight: 20 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
});
