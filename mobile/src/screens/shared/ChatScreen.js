import React, { useState } from 'react';
import { View, TextInput, Pressable, Text } from 'react-native';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput placeholder="Type message" value={message} onChangeText={setMessage} style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />
      <Pressable style={{ marginTop: 10 }}><Text>Send (socket integration ready)</Text></Pressable>
    </View>
  );
}
