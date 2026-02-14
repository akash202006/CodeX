import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import colors from '../../theme/colors';

export default function WorkerDashboardScreen() {
  const [online, setOnline] = useState(false);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Pressable onPress={() => setOnline(!online)} style={{ backgroundColor: online ? colors.success : colors.primary, padding: 24, borderRadius: 14 }}>
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '800', fontSize: 20 }}>{online ? 'ONLINE' : 'OFFLINE'}</Text>
      </Pressable>
      <View style={{ marginTop: 16, padding: 12, borderWidth: 1, borderRadius: 8 }}>
        <Text>Incoming Job Request: Rahul • Plumber • 1.4km</Text>
        <Text style={{ marginTop: 8 }}>Accept / Reject buttons + start/end + earnings + withdraw are scaffolded for API integration.</Text>
      </View>
    </View>
  );
}
