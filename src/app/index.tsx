import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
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
          </View>
        </View>
        <TextInput
          style={styles.search}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#6b7280"
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.intro}>
          Everything a student needs between the first lecture and the last
          bus home. Pick a shelf to start browsing.
        </Text>
      </ScrollView>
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
  locationText: { fontSize: 13, fontWeight: '600', color: '#ffffff' },
  search: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#111827',
  },
  content: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#14532d' },
  intro: { fontSize: 14, lineHeight: 20, color: '#374151', marginTop: 6 },
});
