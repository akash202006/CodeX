import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CustomerHomeScreen from '../screens/customer/CustomerHomeScreen';
import WorkerListScreen from '../screens/customer/WorkerListScreen';
import WorkerDetailScreen from '../screens/customer/WorkerDetailScreen';
import LiveTrackingScreen from '../screens/customer/LiveTrackingScreen';
import BookingHistoryScreen from '../screens/shared/BookingHistoryScreen';
import ChatScreen from '../screens/shared/ChatScreen';
import WorkerDashboardScreen from '../screens/worker/WorkerDashboardScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} options={{ title: 'LabourGo' }} />
      <Stack.Screen name="WorkerList" component={WorkerListScreen} options={{ title: 'Nearby Workers' }} />
      <Stack.Screen name="WorkerDetail" component={WorkerDetailScreen} options={{ title: 'Worker Profile' }} />
      <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} options={{ title: 'Live Tracking' }} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="History" component={BookingHistoryScreen} />
      <Stack.Screen name="WorkerDashboard" component={WorkerDashboardScreen} />
    </Stack.Navigator>
  );
}
