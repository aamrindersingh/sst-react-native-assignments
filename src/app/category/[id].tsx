import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const category = categories.find((item) => item.id === id);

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

  return (
    <View style={styles.center}>
      <Stack.Screen options={{ title: category.name ?? 'Category' }} />
      <Text style={styles.title}>{category.name}</Text>
      <Text style={styles.body}>Products are coming next.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f4f7f2' },
  title: { fontSize: 22, fontWeight: '800', color: '#14532d' },
  body: { fontSize: 15, color: '#374151', marginTop: 8, textAlign: 'center' },
  button: { marginTop: 18, backgroundColor: '#14532d', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 20 },
  buttonText: { color: '#ffffff', fontWeight: '700' },
});
