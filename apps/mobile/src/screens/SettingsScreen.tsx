import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export function SettingsScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}><Text style={styles.title}>Sozlamalar</Text></View>
      <View style={styles.card}>
        <Text style={styles.label}>Development session</Text>
        <Text style={styles.value}>Faol</Text>
      </View>
      <Text style={styles.note}>Auth va profil sozlamalari bu bosqichda o‘zgartirilmagan.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#F2F4F7', flex: 1 },
  header: { alignItems: 'center', backgroundColor: '#FFFFFF', height: 58, justifyContent: 'center' },
  title: { color: '#101828', fontSize: 20, fontWeight: '700' },
  card: { alignItems: 'center', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', marginTop: 18, paddingHorizontal: 18, paddingVertical: 16 },
  label: { color: '#101828', fontSize: 15 },
  value: { color: '#12B76A', fontSize: 14, fontWeight: '600' },
  note: { color: '#667085', fontSize: 13, lineHeight: 19, paddingHorizontal: 18, paddingTop: 10 },
});
