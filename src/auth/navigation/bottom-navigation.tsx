import { colors } from "@/src/constants/colors";
import ContinueAsMaster from "@/src/modules/continue-as-master/continue-as-master";
import Home from "@/src/modules/home/home";
import ServicePanel from "@/src/modules/service-panel/service-panel";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";

const Tab = createBottomTabNavigator();

export default function BottomNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 50,
          paddingBottom: 8,
          paddingTop: 0,
          backgroundColor: colors.white, 
        },
        tabBarActiveTintColor: colors.primary,
      
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="ServicePanel"
        component={ServicePanel}
        options={{
          tabBarLabel: 'Services',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="hospital-building" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Master"
        component={ContinueAsMaster}
        options={{
          tabBarLabel: 'Master',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-multiple-check" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
