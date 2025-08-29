// app/screens/common/OwnerSignUpScreen.tsx
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { TextInput, Button, Text, Checkbox } from 'react-native-paper';
import Colors from '../../../src/constants/colors';
import { useRouter } from 'expo-router';

export default function OwnerSignUpScreen() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [idImage, setIdImage] = useState(false);
  const [certified, setCertified] = useState(false);
  const router = useRouter();

  const handleSignUp = () => {
    if (!name || !mobile || !idImage || !certified) {
      Alert.alert('Error', 'Please complete all steps and certify your ownership');
      return;
    }
    router.replace('/owner/(tabs)');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Owner Verification & Sign-Up</Text>
      <TextInput
        label="Full Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        label="Mobile Number"
        value={mobile}
        onChangeText={setMobile}
        keyboardType="phone-pad"
        style={styles.input}
      />
      <TouchableOpacity style={styles.uploadButton}>
        <Text>Upload Government ID (Aadhar/PAN)</Text>
      </TouchableOpacity>
      <Checkbox.Item
        status={certified ? 'checked' : 'unchecked'}
        onPress={() => setCertified(!certified)}
        label="I certify I am the legal owner"
      />
      <Button
        mode="contained"
        buttonColor={Colors.primary}
        onPress={handleSignUp}
        style={styles.button}>
        Sign Up as Owner
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 16
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center'
  },
  input: {
    backgroundColor: Colors.white
  },
  uploadButton: {
    borderWidth: 1,
    borderColor: Colors.grey,
    padding: 16,
    borderRadius: 6,
    alignItems: 'center'
  },
  button: {
    marginTop: 20,
    paddingVertical: 6
  }
});
