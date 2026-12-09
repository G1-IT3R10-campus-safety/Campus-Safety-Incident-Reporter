// Presentation Layer: Report History Screen (Assigned: Richmarie Porras)
// Demonstrates: local useState filters, useEffect syncing initialCategory, Redux-Saga UPDATE & DELETE.
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Platform,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import IncidentCard from '../components/IncidentCard';
import {
  fetchIncidentsRequest,
  updateStatusRequest,
  deleteIncidentRequest,
} from '../redux/incidentActions';
import { COLORS, CATEGORIES, STATUSES } from '../theme';

export default function HistoryScreen({ initialCategory = 'All' }) {
  const dispatch = useDispatch();
  const { items, loading, updatingId, error } = useSelector((state) => state);

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState(initialCategory);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    setFilterCategory(initialCategory || 'All');
  }, [initialCategory]);

  const handleAdvanceStatus = (id, currentStatus) => {
    dispatch(updateStatusRequest(id, currentStatus));
  };

  const handleDelete = (incident) => {
    const confirmDelete = () => dispatch(deleteIncidentRequest(incident.id));

    if (Platform.OS === 'web') {
      if (window.confirm(`Delete "${incident.title}"?`)) confirmDelete();
      return;
    }

    Alert.alert('Delete report', `Remove "${incident.title}" from Supabase?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: confirmDelete },
    ]);
  };

  const query = search.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchCategory = filterCategory === 'All' || item.category === filterCategory;
    const matchStatus = filterStatus === 'All' || item.status === filterStatus;
    const matchQuery =
      !query ||
      (item.title || '').toLowerCase().includes(query) ||
      (item.location || '').toLowerCase().includes(query);
    return matchCategory && matchStatus && matchQuery;
  });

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
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <TextInput
        style={styles.searchInput}
        placeholder="Search title or campus location..."
        placeholderTextColor={COLORS.textMuted}
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {['All', ...CATEGORIES].map((cat) => {
          const active = filterCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setFilterCategory(cat)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {['All', ...STATUSES].map((st) => {
          const active = filterStatus === st;
          return (
            <TouchableOpacity
              key={st}
              style={[styles.chip, active && styles.chipStatusActive]}
              onPress={() => setFilterStatus(st)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{st}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {filtered.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No matching reports</Text>
          <Text style={styles.emptySubtitle}>
            Try clearing your search or filter, or pull down to refresh.
          </Text>
        </View>
      ) : (
        filtered.map((incident) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
            interactive
            busy={updatingId === incident.id}
            onAdvanceStatus={handleAdvanceStatus}
            onDelete={handleDelete}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 28 },
  errorBox: { backgroundColor: COLORS.dangerSoft, borderRadius: 12, padding: 12, marginBottom: 12 },
  errorText: { color: COLORS.danger, fontSize: 12 },
  searchInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 10,
  },
  chipRow: { marginBottom: 10, flexGrow: 0 },
  chip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 6,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipStatusActive: { backgroundColor: COLORS.text, borderColor: COLORS.text },
  chipText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  chipTextActive: { color: COLORS.white },
  emptyBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  emptySubtitle: { fontSize: 12, color: COLORS.textMuted, marginTop: 4, textAlign: 'center' },
});
