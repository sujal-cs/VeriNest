// app/screens/student/Saved.tsx
import React from 'react';
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image
} from 'react-native';
import Colors from '../../../src/constants/colors';

const saved = [
  { id: '1', title: 'Cozy Single Room', rent: 12000, image: 'https://via.placeholder.com/300', status: 'Available' },
  { id: '2', title: 'Shared Accommodation', rent: 8500, image: 'https://via.placeholder.com/300', status: 'Rented' },
];

export default function Saved() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={saved}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.image }} style={styles.thumb} />
            <View style={styles.texts}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.rent}>₹{item.rent}/mo</Text>
            </View>
            <View style={[styles.badge, item.status === 'Available' ? styles.green : styles.red]}>
              <Text style={styles.badgeText}>{item.status}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  list: { padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  thumb: { width: 80, height: 80, borderRadius: 8, marginRight: 12 },
  texts: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  rent: { color: Colors.primary, marginTop: 4 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  green: { backgroundColor: Colors.success },
  red: { backgroundColor: Colors.danger },
  badgeText: { color: Colors.white, fontSize: 12 }
});
