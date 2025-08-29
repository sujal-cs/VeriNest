// app/screens/owner/Dashboard.tsx
import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  FlatList,
  View,
  Text,
  TouchableOpacity
} from 'react-native';
import Colors from '../../../src/constants/colors';

const properties = [
  { id: '1', name: 'Downtown Apartment', status: 'Listed' },
  { id: '2', name: 'Bungalow in Suburb', status: 'Rented' }
];

export default function OwnerDashboard() {
  const handleAddProperty = () => {
    // Navigate to add property flow
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Properties</Text>
        <TouchableOpacity style={styles.fab} onPress={handleAddProperty}>
          <Text style={styles.fabText}>＋</Text>
        </TouchableOpacity>
      </View>
      {properties.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No properties listed yet. Tap + to add one!</Text>
        </View>
      ) : (
        <FlatList
          data={properties}
          keyExtractor={(item) => item.id}
          style={styles.list}
          renderItem={({ item }) => (
            <View style={styles.propertyCard}>
              <Text style={styles.propertyName}>{item.name}</Text>
              <Text style={[styles.status, item.status === 'Rented' ? styles.rented : styles.listed]}>
                {item.status}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.grey },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '600' },
  fab: {
    backgroundColor: Colors.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center'
  },
  fabText: { fontSize: 24, color: 'white' },
  list: { marginTop: 16 },
  propertyCard: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 8,
    marginBottom: 12
  },
  propertyName: { fontSize: 16, fontWeight: '600' },
  status: { marginTop: 8, fontSize: 14, fontWeight: '500' },
  listed: { color: Colors.success },
  rented: { color: Colors.danger },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
