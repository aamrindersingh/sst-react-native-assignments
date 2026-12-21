import { StyleSheet, Text, View } from 'react-native';

export default function CartScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Your cart</Text>
      <Text style={styles.body}>The full cart screen is the next milestone.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f7f2', padding: 24 },
  title: { fontSize: 22, fontWeight: '800', color: '#14532d' },
  body: { fontSize: 15, color: '#374151', marginTop: 8 },
});
