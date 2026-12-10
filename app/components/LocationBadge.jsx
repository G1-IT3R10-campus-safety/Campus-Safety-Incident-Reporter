// Presentation Component: Live GPS Location Strip (Assigned: Arwin Ambag)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function LocationBadge({ latitude, longitude, status, onRefreshGps }) {
  const isLocked = status === 'granted' && latitude && longitude;
  const label =
    status === 'loading'
      ? 'Acquiring campus GPS...'
      : isLocked
      ? `GPS locked · ${latitude}° N, ${longitude}° E`
      : 'GPS unavailable · manual location only';

  return (
    <View style={styles.strip}>
      <View style={styles.left}>
        <Feather name="map-pin" size={14} color={COLORS.white} />
        <Text style={styles.text} numberOfLines={1}>
          {label}
        </Text>
      </View>
      {onRefreshGps && (
        <TouchableOpacity onPress={onRefreshGps} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.action}>Refresh</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 8,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  text: {
    color: COLORS.white,
    fontSize: 12,
    opacity: 0.92,
    flexShrink: 1,
  },
  action: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
