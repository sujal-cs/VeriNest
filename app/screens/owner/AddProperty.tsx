// app/screens/owner/AddProperty.tsx
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Button,
  ScrollView
} from 'react-native';
import { ProgressBar } from 'react-native-paper';
import Colors from '../../../src/constants/colors';

const steps = ['Basics', 'Pricing', 'Amenities', 'Photos'];

export default function AddProperty() {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{steps[step]}</Text>
      <ProgressBar
        progress={(step + 1) / steps.length}
        color={Colors.primary}
        style={styles.progress}
      />
      <ScrollView style={styles.form}>
        {step === 0 && (
          <>
            <TextInput placeholder="Property Type" style={styles.input} />
            <TextInput placeholder="Address" style={styles.input} />
            <TextInput placeholder="Map Pin (lat,long)" style={styles.input} />
          </>
        )}
        {step === 1 && (
          <>
            <TextInput placeholder="Rent" style={styles.input} keyboardType="numeric" />
            <TextInput placeholder="Deposit" style={styles.input} keyboardType="numeric" />
            <TextInput placeholder="Electricity Charges" style={styles.input} />
            <TextInput placeholder="Water Charges" style={styles.input} />
          </>
        )}
        {step === 2 && (
          <Text style={{ textAlign: 'center', margin: 20 }}>
            [Amenity icons grid goes here]
          </Text>
        )}
        {step === 3 && (
          <>
            <TextInput placeholder="Photos (upload)" style={styles.input} />
            <TextInput placeholder="Listing Title" style={styles.input} />
            <TextInput placeholder="Description" style={styles.input} multiline />
          </>
        )}
      </ScrollView>
      <View style={styles.buttons}>
        <Button
          title="Back"
          disabled={step === 0}
          color={Colors.grey}
          onPress={back}
        />
        <Button
          title={step === steps.length - 1 ? 'Finish' : 'Next'}
          onPress={next}
          color={Colors.primary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.white },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
  progress: { height: 8, borderRadius: 4, marginBottom: 16 },
  form: { flex: 1 },
  input: {
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 6,
    padding: 12,
    marginBottom: 12
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});
