// Presentation Layer: Dashboard Screen (Assigned: Kirklan Caberte)
// Demonstrates: useSelector, useDispatch, useEffect (initial Supabase fetch), pull-to-refresh.
import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import IncidentCard from '../components/IncidentCard';
import { fetchIncidentsRequest } from '../redux/incidentActions';
import { COLORS, CATEGORIES } from '../theme';

export default function HomeScreen({ onNavigate, onJumpToCategory }) {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state);

  // Side effect: hydrate incidents from Supabase via Redux-Saga on mount
  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchIncidentsRequest());
    }
  }, [dispatch]);

  const openCount = items.filter((item) => item.status === 'Open').length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={() => dispatch(fetchIncidentsRequest())}
          tintColor={COLORS.primary}
        />
      }
    >
      {error ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      {/* Primary Action Card */}
      <View style={styles.ctaCard}>
        <View style={styles.ctaCopy}>
          <Text style={styles.ctaTitle}>Spot a campus hazard?</Text>
          <Text style={styles.ctaSubtitle}>
            {openCount} open report{openCount === 1 ? '' : 's'} right now
          </Text>
        </View>
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => onNavigate && onNavigate('report')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaButtonText}>File report</Text>
        </TouchableOpacity>
      </View>

      {/* 4-Category Summary (Unified Soft Pine pills) */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.sectionMeta}>{items.length} total logged</Text>
      </View>

      <View style={styles.grid}>
        {CATEGORIES.map((category) => {
          const count = items.filter((item) => item.category === category).length;
          return (
            <TouchableOpacity
              key={category}
              style={styles.statCard}
              onPress={() => onJumpToCategory && onJumpToCategory(category)}
              activeOpacity={0.8}
            >
              <Text style={styles.statLabel}>{category}</Text>
              <View style={styles.statPill}>
                <Text style={styles.statCount}>{count}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Recent Reports */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent reports</Text>
        <TouchableOpacity onPress={() => onNavigate && onNavigate('history')}>
          <Text style={styles.linkText}>View all</Text>
        </TouchableOpacity>
      </View>

      {loading && items.length === 0 ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="small" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading campus incidents...</Text>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No incidents logged yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap "File report" above to submit the first campus safety incident.
          </Text>
        </View>
      ) : (
        items.slice(0, 3).map((incident) => (
          <IncidentCard key={incident.id} incident={incident} interactive={false} />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  errorBanner: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    lineHeight: 17,
  },
  ctaCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  ctaCopy: {
    flex: 1,
  },
  ctaTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  ctaSubtitle: {
    color: COLORS.white,
    opacity: 0.85,
    fontSize: 12,
    marginTop: 2,
  },
  ctaButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
  },
  ctaButtonText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  sectionMeta: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  linkText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    width: '48.4%',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  statPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statCount: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  loadingBox: {
    alignItems: 'center',
    paddingVertical: 28,
    gap: 8,
  },
  loadingText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  emptyBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
});
