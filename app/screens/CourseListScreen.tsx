import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';

const COURSES = [
  { id: '1', title: 'Intro to React Native', description: 'Learn the basics of React Native.' },
  { id: '2', title: 'Advanced JavaScript', description: 'Deep dive into JS concepts.' },
  { id: '3', title: 'UI/UX for Developers', description: 'Design better user interfaces.' },
];

export default function CourseListScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <FlatList
        data={COURSES}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate('CourseDetail', item)}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  item: { padding: 16, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 18, fontWeight: 'bold' },
  desc: { color: '#666' },
});