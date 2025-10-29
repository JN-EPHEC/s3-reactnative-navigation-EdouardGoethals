import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CoursesTabNavigator from './CoursesTabNavigator';
import ProfileScreen from '../screens/ProfileScreen';

const Drawer = createDrawerNavigator();

export default function RootDrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name="Courses"
        component={CoursesTabNavigator}
        options={{ drawerLabel: 'Courses' }}
      />
      <Drawer.Screen
        name="MyProfile"
        component={ProfileScreen}
        options={{ drawerLabel: 'My Profile', title: 'Profile' }}
      />
    </Drawer.Navigator>
  );
}
