import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import colors from '../theme/colors';

const categories = ['plumber', 'electrician', 'carpenter', 'painter', 'mason', 'welder'];

export default function CategoryGrid({ onSelect }) {
  return (
    <FlatList
      data={categories}
      numColumns={3}
      keyExtractor={(item) => item}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => onSelect(item)}
          style={{ flex: 1, margin: 6, backgroundColor: colors.white, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: colors.border }}
        >
          <Text style={{ textAlign: 'center', textTransform: 'capitalize', color: colors.dark }}>{item}</Text>
        </Pressable>
      )}
    />
  );
}
