// app/screens/student/Inquiries.tsx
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

const inquiries = [
  { id: '1', property: 'Cozy Single Room', status: 'Pending' },
  { id: '2', property: 'Shared Accommodation', status: 'Approved' },
  { id: '3', property: 'Studio Apartment', status: 'Declined' }
];

export default function Inquiries() {
  const renderItem = ({ item }: any) => {
    const color =
      item.status === 'Pending'
        ? Colors.danger
        : item.status === 'Approved'
        ? Colors.success
        : Colors.danger;

    return (
      <View style={styles.card}>
        <View style={styles.info}>
          <Text style={styles.property}>{item.property}</Text>
          <Text style={[styles.status, { color }]}>{item.status}</Text>
        </View>
        {item.status === 'Approved' && (
          <TouchableOpacity style={[styles.button, { backgroundColor: Colors.primary }]}>
            <Text style={styles.buttonText}>Call Owner</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={inquiries}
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
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  info: {},
  property: { fontSize: 16, fontWeight: '600' },
  status: { marginTop: 4, fontSize: 14, fontWeight: '500' },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6
  },
  buttonText: { color: Colors.white }
});
