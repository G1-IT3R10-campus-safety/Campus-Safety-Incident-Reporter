// Presentation Component: Incident Card (Assigned: Richmarie Porras)
// Unified Soft Pine category pill + read-only semantic status badge + one-way status progression.
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { getNextStatus } from '../utils/validation';

function formatTimestamp(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function IncidentCard({
  incident,
  interactive = false,
  busy = false,
  onAdvanceStatus,
  onDelete,
}) {
  const statusStyle = COLORS.status[incident.status] || COLORS.status.Open;
  const nextTransition = getNextStatus(incident.status);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{incident.category}</Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: statusStyle.bg }]}>
          <Text style={[styles.statusText, { color: statusStyle.text }]}>
            {incident.status || 'Open'}
          </Text>
        </View>
      </View>

      <Text style={styles.title}>{incident.title}</Text>
      <Text style={styles.meta}>
        {incident.location} · {formatTimestamp(incident.created_at)}
      </Text>

      <Text style={styles.description}>{incident.description}</Text>

      {incident.photo_url ? (
        <Image source={{ uri: incident.photo_url }} style={styles.photo} resizeMode="cover" />
      ) : null}

      {interactive && (
        <View style={styles.footer}>
          {nextTransition ? (
            <TouchableOpacity
              style={[styles.advanceBtn, busy && styles.disabled]}
              onPress={() => onAdvanceStatus && onAdvanceStatus(incident.id, incident.status)}
              disabled={busy}
            >
              <Text style={styles.advanceBtnText}>
                {busy ? 'Updating...' : nextTransition.label}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.lockedRow}>
              <Feather name="check-circle" size={14} color={COLORS.status.Resolved.text} />
              <Text style={styles.lockedText}>Completed · Locked</Text>
            </View>
          )}

          <TouchableOpacity
            onPress={() => onDelete && onDelete(incident)}
            disabled={busy}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  meta: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  photo: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: COLORS.surfaceMuted,
  },
  footer: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceMuted,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  advanceBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  advanceBtnText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  lockedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  lockedText: {
    color: COLORS.status.Resolved.text,
    fontSize: 12,
    fontWeight: '600',
  },
  deleteText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
});
