import { useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import CartRow from '@/components/CartRow';
import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { cartItems, totalItems, totalAmount, addToCart, decrementQuantity, removeFromCart, clearCart } =
    useCart();
  const router = useRouter();

  const confirmClear = () => {
    Alert.alert('Clear cart', 'Remove every item from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Your cart is empty</Text>
        <Text style={styles.body}>Add a few things from the shelves and they will show up here.</Text>
        <Pressable style={styles.button} onPress={() => router.replace('/')}>
          <Text style={styles.buttonText}>Start Shopping</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CartRow
            item={item}
            onIncrease={() => addToCart(item.product)}
            onDecrease={decrementQuantity}
            onRemove={removeFromCart}
          />
        )}
        ListFooterComponent={
          <Pressable onPress={confirmClear} accessibilityRole="button" accessibilityLabel="Clear cart">
            <Text style={styles.clear}>Clear cart</Text>
          </Pressable>
        }
      />
      <View style={styles.footer}>
        <Text style={styles.footerItems}>
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </Text>
        <Text style={styles.footerTotal}>Total ₹{totalAmount.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f7f2' },
  list: { padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f7f2', padding: 24 },
  title: { fontSize: 22, fontWeight: '800', color: '#14532d' },
  body: { fontSize: 15, color: '#374151', marginTop: 8, textAlign: 'center', lineHeight: 22 },
  button: { marginTop: 18, backgroundColor: '#14532d', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 20 },
  buttonText: { color: '#ffffff', fontWeight: '700' },
  clear: { color: '#b91c1c', fontWeight: '600', textAlign: 'center', paddingVertical: 12 },
  footer: {
    backgroundColor: '#14532d',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerItems: { color: '#bbf7d0', fontSize: 14 },
  footerTotal: { color: '#ffffff', fontSize: 18, fontWeight: '800' },
});
