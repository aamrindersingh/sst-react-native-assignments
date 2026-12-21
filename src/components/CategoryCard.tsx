import { Image, Pressable, StyleSheet, Text } from 'react-native';

import type { Category } from '@/data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
    >
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pressed: { opacity: 0.7 },
  image: { width: '100%', height: 96, backgroundColor: '#dcfce7' },
  name: { fontSize: 15, fontWeight: '600', color: '#14532d', padding: 10 },
});
