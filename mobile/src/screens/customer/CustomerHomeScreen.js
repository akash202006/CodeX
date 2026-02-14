import React, { useState } from 'react';
import { Text, TextInput, View, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import CategoryGrid from '../../components/CategoryGrid';
import colors from '../../theme/colors';

export default function CustomerHomeScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState('');

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F8F8F8' }}>
      <TextInput
        placeholder="Search skill or worker"
        value={search}
        onChangeText={setSearch}
        style={{ backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 12 }}
      />
      <Pressable style={{ backgroundColor: colors.primary, padding: 12, borderRadius: 10, marginBottom: 14 }}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>{t('findWorker')}</Text>
      </Pressable>
      <Pressable onPress={() => i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en')}>
        <Text style={{ color: colors.muted, marginBottom: 12 }}>Switch Language</Text>
      </Pressable>
      <CategoryGrid onSelect={(skill) => navigation.navigate('WorkerList', { skill, search })} />
    </View>
  );
}
