import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import Colors from '../../../../src/constants/colors';
import Home from '../Home';
import Saved from '../Saved';
import Inquiries from '../Inquiries';
import Profile from '../Profile';

const Tab = createBottomTabNavigator();

export default function StudentTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.grey,
        tabBarStyle: { backgroundColor: Colors.white, height: 60 },
        tabBarIcon: ({ color, size }) => {
          let name: string;
          if (route.name === 'Home') name = 'home';
          else if (route.name === 'Saved') name = 'favorite';
          else if (route.name === 'Inquiries') name = 'message';
          else name = 'person';
          return <MaterialIcons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Saved" component={Saved} />
      <Tab.Screen name="Inquiries" component={Inquiries} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}
