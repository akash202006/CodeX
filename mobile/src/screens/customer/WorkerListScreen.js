import React from 'react';
import { FlatList, View } from 'react-native';
import WorkerCard from '../../components/WorkerCard';

const workers = [
  { id: '1', name: 'Suresh', skill: 'plumber', rating: 4.8, rate: 250, distance: 1.4, isVerified: true, emergency: true },
  { id: '2', name: 'Vijay', skill: 'plumber', rating: 4.5, rate: 220, distance: 2.6, isVerified: false, emergency: false }
];

export default function WorkerListScreen({ route, navigation }) {
  const { skill } = route.params;
  const list = workers.filter((w) => w.skill === skill);
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList data={list} keyExtractor={(item) => item.id} renderItem={({ item }) => <WorkerCard worker={item} onPress={() => navigation.navigate('WorkerDetail', { worker: item })} />} />
    </View>
  );
}
