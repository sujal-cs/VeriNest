// app/screens/common/StudentSignUpScreen.tsx
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Text,
} from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import Colors from '../../../src/constants/colors';
import { useRouter } from 'expo-router';

export default function StudentSignUp() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [college, setCollege] = useState('');
  const [idPhoto, setIdPhoto] = useState<any>(null);
  const router = useRouter();

  const handleOTPVerification = () => {
    // Dummy OTP flow
    Alert.alert('OTP Sent', 'OTP sent to ' + mobile);
  };

  const handleNext = () => {
    if (!fullName || !mobile || !college || !idPhoto) {
      Alert.alert('Error', 'Please fill all fields and upload ID');
      return;
    }
    // Proceed to home (demo)
    router.replace('/student/(tabs)/home');
  };

  const pickIdPhoto = () => {
    // Placeholder for image picker
    Alert.alert('Upload ID', 'Image picker not implemented');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Create Your Secure Profile</Text>
        <TextInput
          label="Full Name"
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
        />
        <TextInput
          label="Mobile Number"
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          style={styles.input}
        />
        <TouchableOpacity style={styles.uploadButton} onPress={pickIdPhoto}>
          <Text style={styles.uploadText}>Upload Photo of Your College ID</Text>
        </TouchableOpacity>
        <HelperText type="info" visible={true}>
          We respect your data privacy.
        </HelperText>
        <Button
          mode="contained"
          onPress={handleOTPVerification}
          style={styles.btn}
          buttonColor={Colors.primary}>
          Verify Mobile (OTP)
        </Button>
        <Button
          mode="contained"
          onPress={handleNext}
          style={styles.btn}
          buttonColor={Colors.accent}>
          Create Profile
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  content: { flexGrow: 1, justifyContent: 'center' },
  heading: { fontSize: 24, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  input: { marginBottom: 12 },
  uploadButton: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#eee',
    marginVertical: 12,
    borderRadius: 8,
  },
  uploadText: { color: Colors.primary, fontSize: 16 },
  btn: { marginVertical: 8 },
});
