import React from 'react';
import { Text, View, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useBooking } from '../../context/BookingContext';
import colors from '../../theme/colors';

export default function WorkerDetailScreen({ route, navigation }) {
  const { worker } = route.params;
  const { t } = useTranslation();
  const { setCurrentBooking } = useBooking();

  const bookWorker = () => {
    setCurrentBooking({ id: `BKG-${Date.now()}`, worker, eta: 12, status: 'accepted' });
    navigation.navigate('LiveTracking');
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '800' }}>{worker.name} {worker.isVerified ? '✅ Verified' : ''}</Text>
      <Text style={{ marginTop: 8 }}>{worker.skill} • {worker.rating}⭐ • ₹{worker.rate}/hr</Text>
      <Text style={{ marginTop: 8 }}>Portfolio photos and reviews section</Text>
      {worker.emergency && <Text style={{ color: colors.success, marginTop: 8 }}>Emergency worker available 24/7</Text>}
      <Pressable onPress={bookWorker} style={{ marginTop: 20, backgroundColor: colors.primary, padding: 14, borderRadius: 10 }}>
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>{t('bookNow')}</Text>
      </Pressable>
    </View>
  );
}
