import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import CoursesStackNavigator from './CoursesStackNavigator';
import WishlistScreen from '../screens/WishlistScreen';

const Tab = createBottomTabNavigator();

export default function CoursesTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tab.Screen
        name="AllCourses"
        component={CoursesStackNavigator}
        options={{
          headerShown: false,
          tabBarLabel: 'All Courses',
          tabBarIcon: ({ color }) => <Text style={{ color }}>📚</Text>,
        }}
      />
      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          tabBarLabel: 'My Wishlist',
          tabBarIcon: ({ color }) => <Text style={{ color }}>💖</Text>,
        }}
      />
    </Tab.Navigator>
  );
}
