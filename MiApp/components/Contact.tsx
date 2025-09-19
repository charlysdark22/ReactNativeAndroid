import React, { useCallback, memo } from 'react';
import { StyleSheet, Linking } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { Link } from 'expo-router';
import { sharedStyles } from '../constants/styles';

const Contact = () => {
  const handlePhonePress = useCallback(() => {
    Linking.openURL('tel:+5353932292');
  }, []);

  const handleEmailPress = useCallback(() => {
    Linking.openURL('mailto:carlosaguilardark22@gmail.com');
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Información de Contacto</ThemedText>
      
      <ThemedView style={styles.infoContainer}>
        <ThemedText style={styles.label}>Nombre:</ThemedText>
        <ThemedText style={styles.value}>Carlos Manuel Aguilar Saez</ThemedText>
      </ThemedView>

      <ThemedView style={styles.infoContainer}>
        <ThemedText style={styles.label}>Teléfono:</ThemedText>
        <ThemedText style={styles.value} onPress={handlePhonePress}>
          +5353932292
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.infoContainer}>
        <ThemedText style={styles.label}>Email:</ThemedText>
        <ThemedText style={styles.value} onPress={handleEmailPress}>
          carlosaguilardark22@gmail.com
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
};

export default memo(Contact);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  infoContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    marginBottom: 10,
  },
});

