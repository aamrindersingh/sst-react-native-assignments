import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Explore</Text>
      <Text style={styles.body}>
        Offers and new arrivals from around campus will show up here.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7f2', padding: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#14532d' },
  body: { fontSize: 15, color: '#374151', marginTop: 8, lineHeight: 22 },
});
