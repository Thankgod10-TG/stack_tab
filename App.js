import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

// Import our screens
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import DetailsScreen from './screens/DetailsScreen';

// ========================================
// CREATE NAVIGATORS
// ========================================

// Stack Navigator - for screens that stack on top of each other
const Stack = createStackNavigator();

// Tab Navigator - for bottom tabs
const Tab = createBottomTabNavigator();

// ========================================
// TAB NAVIGATOR COMPONENT
// ========================================
// This creates the bottom tabs with Home, Profile, and Settings
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        // Styling for the bottom tabs
        tabBarActiveTintColor: '#1976D2', // Color when tab is active
        tabBarInactiveTintColor: '#999',  // Color when tab is inactive
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          height: 60,
          paddingBottom: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: '#1976D2',
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* Home Tab */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        
      />

      {/* Profile Tab */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        
      />

      {/* Settings Tab */}
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
       
      />
    </Tab.Navigator>
  );
}

// ========================================
// MAIN APP COMPONENT
// ========================================
export default function App() {
  return (
    <NavigationContainer>
      {/* Stack Navigator wraps everything */}
      <Stack.Navigator>
        {/* First screen: The Tab Navigator (contains Home, Profile, Settings) */}
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{
            headerShown: false, // Hide header for tab navigator
          }}
        />

        {/* Second screen: Details (will slide in from right) */}
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{
            title: 'Details',
            headerStyle: {
              backgroundColor: '#E91E63',
            },
            headerTintColor: 'white',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}