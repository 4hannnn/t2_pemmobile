import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, Platform } from 'react-native';

import RingkasanScreen from './screens/RingkasanScreen';
import DaftarPertemuanScreen from './screens/DaftarPertemuanScreen';
import JadwalHariScreen from './screens/JadwalHariScreen';

const Tab = createBottomTabNavigator();

// Ikon tab minimalis menggunakan teks/simbol
const TabIcon = ({ label, focused }) => (
  <View style={{ alignItems: 'center' }}>
    <View
      style={{
        width: 28,
        height: 3,
        borderRadius: 2,
        backgroundColor: focused ? '#1C1C1E' : 'transparent',
        marginBottom: 2,
      }}
    />
  </View>
);

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#EBEBEB',
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 85 : 65,
            paddingBottom: Platform.OS === 'ios' ? 24 : 10,
            paddingTop: 10,
            elevation: 0,
            shadowColor: '#000000',
            shadowOffset: { width: 0, height: -1 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
          },
          tabBarActiveTintColor: '#1C1C1E',
          tabBarInactiveTintColor: '#AEAEB2',
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            letterSpacing: 0.2,
          },
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{
            tabBarLabel: 'Ringkasan',
            tabBarIcon: ({ focused }) => (
              <TabIcon label="Ringkasan" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{
            tabBarLabel: 'Pertemuan',
            tabBarIcon: ({ focused }) => (
              <TabIcon label="Pertemuan" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Jadwal Hari"
          component={JadwalHariScreen}
          options={{
            tabBarLabel: 'Jadwal Hari',
            tabBarIcon: ({ focused }) => (
              <TabIcon label="Jadwal Hari" focused={focused} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
