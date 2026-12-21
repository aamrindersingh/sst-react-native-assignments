import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export const CART_BAR_SPACE = 84;

export default function FloatingCartBar() {
  const { totalItems, totalAmount } = useCart();
  const router = useRouter();

  if (totalItems === 0) return null;

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <Pressable
        style={styles.bar}
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`View cart, ${totalItems} items, ${totalAmount.toFixed(2)} rupees`}
      >
        <View>
          <Text style={styles.items}>
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </Text>
          <Text style={styles.amount}>₹{totalAmount.toFixed(2)}</Text>
        </View>
        <Text style={styles.view}>View Cart</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 16, right: 16, bottom: 14 },
  bar: {
    backgroundColor: '#14532d',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
  },
  items: { color: '#bbf7d0', fontSize: 12 },
  amount: { color: '#ffffff', fontSize: 17, fontWeight: '800' },
  view: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
});
