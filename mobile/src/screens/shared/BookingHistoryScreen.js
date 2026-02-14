import React from 'react';
import { FlatList, Text, View } from 'react-native';

const history = [
  { id: 'b1', worker: 'Suresh', amount: 250, payment: 'UPI', ratingGiven: true },
  { id: 'b2', worker: 'Amit', amount: 400, payment: 'Cash', ratingGiven: false }
];

export default function BookingHistoryScreen() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList data={history} keyExtractor={(i) => i.id} renderItem={({ item }) => <Text style={{ marginBottom: 10 }}>{item.worker} • ₹{item.amount} • {item.payment}</Text>} />
    </View>
  );
}
