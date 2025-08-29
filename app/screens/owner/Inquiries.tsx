// app/screens/owner/Inquiries.tsx
import React from 'react';
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  View,
  Text,
  TouchableOpacity
} from 'react-native';
import Colors from '../../../src/constants/colors';

const allInquiries = [
  { id: '1', name: 'Alice', property: 'Cozy Single Room', status: 'Pending' },
  { id: '2', name: 'Bob', property: 'Cozy Single Room', status: 'Approved' }
];

export default function Inquiries() {
  const renderItem = ({ item }: any) => {
    const statusColor =
      item.status === 'Pending'
        ? Colors.danger
        : item.status === 'Approved'
        ? Colors.success
        : Colors.danger;

    return (
      <View style={styles.card}>
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.property}>{item.property}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={[styles.btn, { backgroundColor: Colors.danger }]}>
            <Text style={styles.btnText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, { backgroundColor: Colors.primary }]}>
            <Text style={styles.btnText}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={allInquiries}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.grey },
  list: { padding: 16 },
  card: {
    backgroundColor: Colors.white,
    padding: 16,
    marginBottom: 12,
    borderRadius: 8
  },
  name: { fontSize: 16, fontWeight: '600' },
  property: { color: Colors.grey, marginTop: 4 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 12 },
  btn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  btnText: { color: Colors.white }
});
