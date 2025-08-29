// app/screens/common/SplashScreen.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../../../src/constants/colors';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
  const fade = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      router.replace('/common/Login');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={[Colors.primary, '#0F2D52']}
      style={styles.container}>
      <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
        <Text style={styles.logo}>🏠🎓</Text>
        <Text style={styles.title}>VeriNest</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  logo: {
    fontSize: 64,
    marginBottom: 20
  },
  title: {
    fontSize: 32,
    color: Colors.white,
    fontWeight: 'bold'
  }
});
