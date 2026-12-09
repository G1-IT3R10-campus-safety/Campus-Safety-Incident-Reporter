// Main Application Shell — Campus Safety & Incident Reporter (Final PIT v2)
// IT3R10 · Group 1 · Theme: Safety Pine (#1F4E46)
import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  TouchableOpacity,
  Text,
  StatusBar,
  Platform,
} from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';

import store from './app/redux/store';
import { fetchIncidentsRequest } from './app/redux/incidentActions';
import HomeScreen from './app/screens/HomeScreen';
import ReportScreen from './app/screens/ReportScreen';
import HistoryScreen from './app/screens/HistoryScreen';
import LocationBadge from './app/components/LocationBadge';
import { requestLocationPermission } from './app/services/deviceFeatures';
import { COLORS } from './app/theme';

function MainShell() {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.loading);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [historyCategory, setHistoryCategory] = useState('All');
  const [gpsData, setGpsData] = useState({
    latitude: null,
    longitude: null,
    status: 'loading',
  });

  const refreshGps = useCallback(async () => {
    setGpsData((prev) => ({ ...prev, status: 'loading' }));
    const result = await requestLocationPermission();
    if (result.granted && result.coords) {
      setGpsData({
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        status: 'granted',
      });
    } else {
      setGpsData({
        latitude: null,
        longitude: null,
        status: 'denied',
      });
    }
  }, []);

  useEffect(() => {
    refreshGps();
  }, [refreshGps]);

  const handleJumpToCategory = (category) => {
    setHistoryCategory(category);
    setActiveTab('history');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Safety Pine Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Campus Safety</Text>
            <Text style={styles.headerSubtitle}>IT3R10 · Group 1 Incident Desk</Text>
          </View>
          <TouchableOpacity
            style={styles.syncButton}
            onPress={() => dispatch(fetchIncidentsRequest())}
            activeOpacity={0.8}
          >
            <Feather name="refresh-cw" size={13} color={COLORS.white} />
            <Text style={styles.syncText}>{loading ? 'Syncing...' : 'Synced'}</Text>
          </TouchableOpacity>
        </View>

        <LocationBadge
          latitude={gpsData.latitude}
          longitude={gpsData.longitude}
          status={gpsData.status}
          onRefreshGps={refreshGps}
        />
      </View>

      {/* Active Screen */}
      <View style={styles.screenArea}>
        {activeTab === 'dashboard' && (
          <HomeScreen
            onNavigate={(tab) => {
              if (tab === 'history') setHistoryCategory('All');
              setActiveTab(tab);
            }}
            onJumpToCategory={handleJumpToCategory}
          />
        )}
        {activeTab === 'report' && (
          <ReportScreen onNavigate={setActiveTab} gpsData={gpsData} />
        )}
        {activeTab === 'history' && <HistoryScreen initialCategory={historyCategory} />}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        {[
          { key: 'dashboard', label: 'Dashboard', icon: 'grid' },
          { key: 'report', label: 'File report', icon: 'plus-circle' },
          { key: 'history', label: 'History', icon: 'clock' },
        ].map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.navItem, active && styles.navItemActive]}
              onPress={() => {
                if (tab.key === 'history') setHistoryCategory('All');
                setActiveTab(tab.key);
              }}
            >
              <Feather
                name={tab.icon}
                size={18}
                color={active ? COLORS.primary : COLORS.textMuted}
              />
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <MainShell />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 16) + 10 : 14,
    paddingBottom: 14,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: COLORS.white,
    opacity: 0.8,
    fontSize: 12,
    marginTop: 2,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  syncText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  screenArea: {
    flex: 1,
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 6,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    borderRadius: 12,
    gap: 3,
  },
  navItemActive: {
    backgroundColor: COLORS.primarySoft,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  navLabelActive: {
    color: COLORS.primary,
  },
});
