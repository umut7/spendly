import { Tabs } from 'expo-router';
import React from 'react';
import { HapticTab } from '@/components/haptic-tab';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/styles';
import { View, TouchableOpacity } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: colors.third,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          height: 75,
          paddingBottom: 10,
          paddingTop: 5,
          overflow: 'visible',
        }

      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Ana Sayfa',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: 'Hareketler',
          tabBarIcon: ({ color }) => <Ionicons name="wallet" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: '',
          tabBarButton: (props) => (
            <TouchableOpacity
              onPress={props.onPress as any}
              style={{
                top: -15,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 35,
                  backgroundColor: colors.third,
                  justifyContent: 'center',
                  alignItems: 'center',
                  elevation: 5, // Android shadow
                  shadowColor: '#000', // iOS shadow
                  shadowOpacity: 0.3,
                  shadowOffset: { width: 0, height: 3 },
                  shadowRadius: 5,
                }}
              >
                <Ionicons name="add" size={32} color="white" />
              </View>
            </TouchableOpacity>
          ),
        }}
      />

      <Tabs.Screen
        name="summary"
        options={{
          title: 'Özet',
          tabBarIcon: ({ color }) => <Entypo name="bar-graph" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}
