import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  const count = getProductCount(product.id);

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        {count === 0 ? (
          <Pressable
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
            onPress={() => addToCart(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        ) : (
          <View style={styles.stepper}>
            <Pressable
              style={styles.stepButton}
              onPress={() => decrementQuantity(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${product.name}`}
            >
              <Text style={styles.stepText}>-</Text>
            </Pressable>
            <Text style={styles.stepCount} accessibilityLabel={`${count} in cart`}>
              {count}
            </Text>
            <Pressable
              style={styles.stepButton}
              onPress={() => addToCart(product)}
              accessibilityRole="button"
              accessibilityLabel={`Add one more ${product.name}`}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  image: { width: '100%', height: 110, borderRadius: 8, backgroundColor: '#dcfce7' },
  name: { fontSize: 14, fontWeight: '600', color: '#111827', marginTop: 8, minHeight: 36 },
  quantity: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  price: { fontSize: 15, fontWeight: '700', color: '#14532d' },
  add: { borderWidth: 1.5, borderColor: '#14532d', borderRadius: 8, paddingVertical: 5, paddingHorizontal: 14 },
  pressed: { opacity: 0.6 },
  stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#14532d', borderRadius: 8 },
  stepButton: { paddingVertical: 5, paddingHorizontal: 10 },
  stepText: { color: '#ffffff', fontWeight: '800', fontSize: 16 },
  stepCount: { color: '#ffffff', fontWeight: '700', minWidth: 16, textAlign: 'center' },
  addText: { color: '#14532d', fontWeight: '800', fontSize: 13 },
});
