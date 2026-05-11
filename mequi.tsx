// App.tsx
// React Native + TypeScript
// Funciona com Expo ou React Native CLI

import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoBox}>
          <Text style={styles.logoM}>M</Text>
        </View>

        <Text style={styles.storeName}>FSW Donald’s</Text>
      </View>

      {/* Texto principal */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Seja bem-vindo!</Text>

        <Text style={styles.subtitle}>
          Escolha como prefere aproveitar sua refeição.{'\n'}
          Estamos aqui para oferecer praticidade e{'\n'}
          sabor em cada detalhe!
        </Text>
      </View>

      {/* Cards */}
      <View style={styles.cardsContainer}>
        <TouchableOpacity activeOpacity={0.8} style={styles.card}>
          <Text style={styles.emoji}>🍔</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Para comer aqui</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} style={styles.card}>
          <Text style={styles.emoji}>🥡</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Para levar</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
  },

  logoContainer: {
    marginTop: 60,
    alignItems: 'center',
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: '#D52B1E',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoM: {
    color: '#FFC72C',
    fontSize: 42,
    fontWeight: '700',
    lineHeight: 46,
  },

  storeName: {
    marginTop: 10,
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },

  textContainer: {
    marginTop: 120,
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 38,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },

  subtitle: {
    textAlign: 'center',
    color: '#8A8A8A',
    fontSize: 16,
    lineHeight: 24,
  },

  cardsContainer: {
    flexDirection: 'row',
    marginTop: 90,
    gap: 20,
  },

  card: {
    width: 170,
    height: 190,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    borderRadius: 18,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 22,
  },

  emoji: {
    fontSize: 70,
    marginTop: 10,
  },

  button: {
    width: '88%',
    backgroundColor: '#F2F2F2',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});