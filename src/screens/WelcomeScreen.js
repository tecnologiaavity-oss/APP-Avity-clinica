import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import { useFonts, LeagueSpartan_400Regular, LeagueSpartan_700Bold } from '@expo-google-fonts/league-spartan';

const LOGIN_ROUTE = 'LoginProvider';
const CADASTRO_ROUTE = 'CadastroProvider';

export default function WelcomeScreen({ navigation }) {
  const fade = useRef(new Animated.Value(0)).current;
  const move = useRef(new Animated.Value(22)).current;
  const [fontsLoaded] = useFonts({
    LeagueSpartan_400Regular,
    LeagueSpartan_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      Animated.parallel([
        Animated.timing(fade, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(move, { toValue: 0, duration: 900, useNativeDriver: true }),
      ]).start();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F6F0" />

      <View style={styles.topSection}>
        <View style={styles.softOrbOne} />
        <View style={styles.softOrbTwo} />

        <Animated.View
          style={[styles.hero, { opacity: fade, transform: [{ translateY: move }] }]}
        >
          <Text style={styles.brand}>AVITY PARTNERS</Text>

          <Text style={styles.title}>Cresça</Text>
          <Text style={styles.title}>com a</Text>
          <Text style={styles.titleStrong}>Avity.</Text>

          <Text style={styles.subtitle}>
            Conecte seu negócio a pessoas prontas para agendar.
          </Text>
        </Animated.View>
      </View>

      <View style={styles.bottomSection}>
        <Animated.View
          style={[styles.actions, { opacity: fade, transform: [{ translateY: move }] }]}
        >
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate(LOGIN_ROUTE)}
            activeOpacity={0.9}
          >
            <Text style={styles.primaryText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate(CADASTRO_ROUTE)}
            activeOpacity={0.9}
          >
            <Text style={styles.secondaryText}>Cadastrar empresa</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#061B17',
  },

  topSection: {
    flex: 0.68,
    backgroundColor: '#F8F6F0',
    paddingHorizontal: 30,
    justifyContent: 'center',
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
    overflow: 'hidden',
  },

  bottomSection: {
    flex: 0.32,
    backgroundColor: '#061B17',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingTop: 28,
  },

  softOrbOne: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#EAF4EF',
    top: 80,
    right: -100,
  },

  softOrbTwo: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#F1E8D4',
    bottom: 100,
    left: -70,
    opacity: 0.7,
  },

  hero: {
    marginTop: 10,
  },

  brand: {
    fontFamily: 'LeagueSpartan_700Bold',
    fontSize: 12,
    letterSpacing: 4,
    color: '#8A7A55',
    marginBottom: 34,
  },

  title: {
    fontFamily: 'LeagueSpartan_700Bold',
    fontSize: 64,
    lineHeight: 60,
    letterSpacing: -3,
    color: '#061B17',
  },

  titleStrong: {
    fontFamily: 'LeagueSpartan_700Bold',
    fontSize: 72,
    lineHeight: 72,
    letterSpacing: 3,                // <--- espaçamento reduzido (menos que antes)
    color: '#0B4A3F',
  },

  subtitle: {
    fontFamily: 'LeagueSpartan_400Regular',
    fontSize: 17,
    lineHeight: 24,
    color: '#66736F',
    marginTop: 20,
    maxWidth: 310,
  },

  actions: {
    gap: 14,
  },

  primaryButton: {
    height: 64,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },

  primaryText: {
    fontFamily: 'LeagueSpartan_700Bold',
    fontSize: 19,
    color: '#061B17',
  },

  secondaryButton: {
    height: 64,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondaryText: {
    fontFamily: 'LeagueSpartan_700Bold',
    fontSize: 19,
    color: '#FFFFFF',
  },
});