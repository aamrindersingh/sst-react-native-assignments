import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { CartItem } from '@/types/cart';

type Props = {
  item: CartItem;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function CartRow({ item, onIncrease, onDecrease, onRemove }: Props) {
  const { product, count } = item;
  const lineTotal = product.price * count;

  return (
    <View style={styles.row}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.meta}>
          {product.quantity} · ₹{product.price.toFixed(2)} each
        </Text>
        <View style={styles.controls}>
          <View style={styles.stepper}>
            <Pressable
              style={styles.stepButton}
              onPress={() => onDecrease(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${product.name}`}
            >
              <Text style={styles.stepText}>-</Text>
            </Pressable>
            <Text style={styles.count}>{count}</Text>
            <Pressable
              style={styles.stepButton}
              onPress={() => onIncrease(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Add one more ${product.name}`}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
          <Pressable
            onPress={() => onRemove(product.id)}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${product.name} from cart`}
          >
            <Text style={styles.remove}>Remove</Text>
          </Pressable>
        </View>
      </View>
      <Text style={styles.lineTotal}>₹{lineTotal.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  image: { width: 64, height: 64, borderRadius: 8, backgroundColor: '#dcfce7' },
  info: { flex: 1, marginHorizontal: 10 },
  name: { fontSize: 14, fontWeight: '600', color: '#111827' },
  meta: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#14532d', borderRadius: 8 },
  stepButton: { paddingVertical: 4, paddingHorizontal: 10 },
  stepText: { color: '#ffffff', fontWeight: '800', fontSize: 16 },
  count: { color: '#ffffff', fontWeight: '700', minWidth: 16, textAlign: 'center' },
  remove: { color: '#b91c1c', fontSize: 13, fontWeight: '600' },
  lineTotal: { fontSize: 14, fontWeight: '700', color: '#14532d' },
});
