import React from 'react';
import { Text, View, Pressable } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useBooking } from '../../context/BookingContext';

export default function LiveTrackingScreen({ navigation }) {
  const { currentBooking } = useBooking();
  const coordinate = { latitude: 28.6139, longitude: 77.209 };

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} initialRegion={{ ...coordinate, latitudeDelta: 0.03, longitudeDelta: 0.03 }}>
        <Marker coordinate={coordinate} title="Worker" description="On the way" />
      </MapView>
      <View style={{ padding: 16 }}>
        <Text>ETA: {currentBooking?.eta || 10} mins</Text>
        <Pressable onPress={() => navigation.navigate('Chat')} style={{ marginTop: 8 }}><Text>Open Chat</Text></Pressable>
      </View>
    </View>
  );
}
