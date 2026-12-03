import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ navigation, route }) {
  const { name, price } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Деталі товару</Text>
      <Text>Назва: {name}</Text>
      <Text>Ціна: {price} грн</Text>

      <Button
        title="Назад"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  title: {
    fontSize: 24,
  },
});