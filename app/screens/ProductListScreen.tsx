import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ShopStackParamList } from '../navigators/ShopNavigator';

type Props = NativeStackScreenProps<ShopStackParamList, 'ProductList'>;

const PRODUCTS = [
  {
    id: '1',
    name: 'Laptop',
    price: '999.99',
    description: 'High-performance laptop with the latest specifications',
  },
  {
    id: '2',
    name: 'Mouse',
    price: '29.99',
    description: 'Ergonomic wireless mouse with long battery life',
  },
  {
    id: '3',
    name: 'Keyboard',
    price: '59.99',
    description: 'Mechanical keyboard with RGB backlight',
  },
];

export default function ProductListScreen({ navigation }: Props) {
  const renderItem = ({ item }: { item: typeof PRODUCTS[number] }) => (
    <Pressable
      style={({ pressed }) => [styles.productItem, pressed && styles.pressed]}
      onPress={() => navigation.navigate('ProductDetail', item)}
    >
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>${item.price}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  productItem: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  pressed: {
    opacity: 0.7,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    color: '#666',
  },
});