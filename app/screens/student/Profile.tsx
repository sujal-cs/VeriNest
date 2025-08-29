// app/screens/student/Profile.tsx
import React from 'react';
import {
  SafeAreaView,
  View,
  StyleSheet,
  Text,
  TouchableOpacity
} from 'react-native';
import Colors from '../../../src/constants/colors';
import { useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();

  const menu = [
    { label: 'Settings', route: '/settings' },
    { label: 'Help & Support', route: '/help' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.college}>IIT Delhi</Text>
      </View>
      <View style={styles.menu}>
        {menu.map((m) => (
          <TouchableOpacity key={m.label} onPress={() => router.push(m.route)} style={styles.menuItem}>
            <Text style={styles.menuText}>{m.label}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity onPress={() => router.replace('/common/Login')} style={[styles.menuItem, styles.logout]}>
          <Text style={[styles.menuText, { color: Colors.danger }]}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.grey },
  card: {
    backgroundColor: Colors.white,
    padding: 24,
    alignItems: 'center',
    margin: 16,
    borderRadius: 8
  },
  name: { fontSize: 20, fontWeight: '600' },
  college: { fontSize: 16, color: Colors.grey, marginTop: 4 },
  menu: { marginTop: 32 },
  menuItem: {
    padding: 16,
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 6
  },
  menuText: { fontSize: 16 },
  logout: { backgroundColor: Colors.grey }
});
