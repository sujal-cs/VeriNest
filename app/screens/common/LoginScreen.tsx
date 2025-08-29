// app/screens/common/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import Colors from '../../../src/constants/colors';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (!mobile || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    // Demo: mobiles starting with '9' => student
    if (mobile.startsWith('9')) {
      router.replace('/student/(tabs)');
    } else {
      router.replace('/owner/(tabs)');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.heading}>Welcome to VeriNest</Text>
        <TextInput
          label="Mobile Number"
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          style={styles.input}
          outlineColor={Colors.grey}
          activeOutlineColor={Colors.primary}
        />
        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          outlineColor={Colors.grey}
          activeOutlineColor={Colors.primary}
        />
        <Button
          mode="contained"
          onPress={handleLogin}
          buttonColor={Colors.primary}
          style={styles.button}>
          Log In
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  form: { gap: 16 },
  heading: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '600'
  },
  input: { backgroundColor: Colors.white },
  button: { paddingVertical: 6 }
});
