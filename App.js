import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen.js';
import ScanScreen from './src/screens/ScanScreen.js';
import CartScreen from './src/screens/CartScreen.js';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const PlaceholderScreen = () => <View style={styles.placeholderScreen} />;

// --- COMPONENT BỌC CHUNG CHO CÁC ICON (TẠO NỀN XANH) ---
function TabIconWrapper({ focused, children }) {
  return (
    <View style={[styles.iconBg, focused && styles.iconActiveBg]}>
      {children}
    </View>
  );
}

// --- COMPONENT ICON HOME TỰ VẼ (ĐÃ FIX LỖI HIỂN THỊ) ---
function CustomHomeIcon({ color }) {
  return (
    <View style={styles.houseContainer}>
      {/* Mái nhà hình tam giác */}
      <View style={[styles.houseRoof, { borderBottomColor: color }]} />
      {/* Thân nhà */}
      <View style={[styles.houseBody, { borderColor: color }]}>
        {/* Chấm tròn ở giữa */}
        <View style={[styles.houseDot, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

function MainTabs() {
  const ACTIVE_COLOR = "#db3434"; // Màu xanh dương khi chọn
  const INACTIVE_COLOR = "#3474db"; // Màu xám khi không chọn

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIconWrapper focused={focused}>
              <CustomHomeIcon color={focused ? ACTIVE_COLOR : INACTIVE_COLOR} />
            </TabIconWrapper>
          ),
        }}
      />

      <Tab.Screen
        name="NotificationsTab"
        component={PlaceholderScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIconWrapper focused={focused}>
              <View>
                <Ionicons 
                  name="notifications-outline" 
                  size={24} 
                  color={focused ? ACTIVE_COLOR : INACTIVE_COLOR} 
                />
                <View style={styles.redDot} />
              </View>
            </TabIconWrapper>
          ),
        }}
      />

      <Tab.Screen
        name="ScanTab"
        component={PlaceholderScreen}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Scan');
          },
        })}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIconWrapper focused={focused}>
              <MaterialCommunityIcons 
                name="scan-helper" 
                size={28} 
                color={focused ? ACTIVE_COLOR : INACTIVE_COLOR} 
              />
            </TabIconWrapper>
          ),
        }}
      />

      <Tab.Screen
        name="HistoryTab"
        component={PlaceholderScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIconWrapper focused={focused}>
              <MaterialCommunityIcons 
                name="history" 
                size={26} 
                color={focused ? ACTIVE_COLOR : INACTIVE_COLOR} 
              />
            </TabIconWrapper>
          ),
        }}
      />

      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIconWrapper focused={focused}>
              <Feather 
                name="shopping-cart" 
                size={24} 
                color={focused ? ACTIVE_COLOR : INACTIVE_COLOR} 
              />
            </TabIconWrapper>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
          name="Scan"
          component={ScanScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  placeholderScreen: { flex: 1, backgroundColor: '#ffffff' },
  tabBar: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    height: 75,
    elevation: 5,
    borderTopWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    paddingBottom: 0,
  },
  // Nền icon
  iconBg: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActiveBg: {
    backgroundColor: '#E3F2FD', // Nền xanh nhạt
  },
  // Style vẽ nhà (đã căn chỉnh chuẩn)
  houseContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  houseRoof: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: -1, // Để khít với thân nhà
    zIndex: 2,
  },
  houseBody: {
    width: 16,
    height: 12,
    borderWidth: 1.8,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  houseDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  redDot: {
    position: 'absolute',
    right: -2,
    top: 0,
    backgroundColor: '#FF5252',
    width: 7,
    height: 7,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FFF',
  }
});