// screens/HomeScreen.js
import React from 'react';
import { View, Text, Button, ScrollView, StyleSheet, Image } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const { userName } = route.params || {};

  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={require('../assets/logo.png')} // Add a real image here
          style={styles.logo}
        />
        <Text style={styles.welcome}>Welcome, {userName || 'User'}!</Text>
        <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcome: {
    fontSize: 24,
    marginVertical: 20,
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 20,
  },
});
