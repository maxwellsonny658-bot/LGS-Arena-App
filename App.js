
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        LGS ARENA
      </Text>

      <Text style={styles.subtitle}>
        Kerala PSC Learning Platform
      </Text>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>
          📚 Study Practice
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>
          📝 Mock Test
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>
          📊 My Progress
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101820',
    justifyContent: 'center',
    padding: 25
  },

  title: {
    color: '#36D399',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  subtitle: {
    color: '#FFFFFF',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 40
  },

  card: {
    backgroundColor: '#263746',
    padding: 25,
    borderRadius: 15,
    marginBottom: 18
  },

  cardText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold'
  }

});
