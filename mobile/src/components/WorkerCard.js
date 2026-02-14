import React from 'react';
import { Pressable, Text, View } from 'react-native';
import colors from '../theme/colors';

export default function WorkerCard({ worker, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ padding: 14, borderWidth: 1, borderColor: colors.border, borderRadius: 12, marginBottom: 10 }}>
      <Text style={{ fontWeight: '700' }}>{worker.name} {worker.isVerified ? '✅' : ''}</Text>
      <Text>{worker.skill} • ⭐ {worker.rating}</Text>
      <Text>₹{worker.rate}/hr • {worker.distance} km</Text>
    </Pressable>
  );
}
