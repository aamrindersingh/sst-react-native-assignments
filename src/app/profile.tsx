import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Signed in</Text>
      <Text style={styles.body}>Your profile details arrive in the next milestone.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f7f2', padding: 24 },
  title: { fontSize: 22, fontWeight: '800', color: '#14532d' },
  body: { fontSize: 15, color: '#374151', marginTop: 8, textAlign: 'center' },
});
