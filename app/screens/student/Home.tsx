// app/screens/student/Home.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Text
} from 'react-native';
import { Searchbar, Chip, Card } from 'react-native-paper';
import Colors from '../../../src/constants/colors';
import { useRouter } from 'expo-router';

const FILTERS = ['For Boys','For Girls','Single Room','Shared Room'];

const mockData = [
  { id: '1', title: 'Cozy Single Room', location: 'Delhi', rent: 12000, image: 'https://via.placeholder.com/300', verified: true },
  { id: '2', title: 'Shared Accommodation', location: 'Bangalore', rent: 8500, image: 'https://via.placeholder.com/300', verified: true },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<string[]>([]);
  const router = useRouter();

  const toggle = (f: string) =>
    setFilters((curr) =>
      curr.includes(f) ? curr.filter((i) => i !== f) : [...curr, f]
    );

  return (
    <SafeAreaView style={styles.container}>
      <Searchbar
        placeholder="Search..."
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip
            key={f}
            selected={filters.includes(f)}
            onPress={() => toggle(f)}
            style={[styles.chip, filters.includes(f) && { backgroundColor: Colors.primary }]}
            textStyle={{ color: filters.includes(f) ? '#fff' : Colors.grey }}>
            {f}
          </Chip>
        ))}
      </View>
      <FlatList
        data={mockData}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/student/PropertyDetails?id=${item.id}`)}>
            <Card style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.price}>₹{item.rent}/mo</Text>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.loc}>{item.location}</Text>
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.grey },
  search: { margin: 16 },
  chips: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 8 },
  chip: { marginRight: 8 },
  list: { paddingHorizontal: 16 },
  card: { marginBottom: 16 },
  image: { height: 180, width: '100%' },
  info: { padding: 12 },
  price: { color: Colors.primary, fontWeight: 'bold' },
  title: { fontSize: 16, marginTop: 4 },
  loc: { color: Colors.grey, marginTop: 2 },
});
