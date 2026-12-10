// Presentation Layer: File Incident Report Screen (Assigned: Richmarie Porras)
// Demonstrates: local useState form state, useEffect watching Redux submitSuccess, Saga dispatch.
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import CategoryPicker from '../components/CategoryPicker';
import { validateReport } from '../utils/validation';
import { takePhotoEvidence } from '../services/deviceFeatures';
import {
  createIncidentRequest,
  resetSubmitStatus,
  clearIncidentError,
} from '../redux/incidentActions';
import { COLORS } from '../theme';

export default function ReportScreen({ onNavigate, gpsData }) {
  const dispatch = useDispatch();
  const { submitting, submitSuccess, error } = useSelector((state) => state);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Hazard');
  const [locationName, setLocationName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (submitSuccess) {
      setTitle('');
      setCategory('Hazard');
      setLocationName('');
      setDescription('');
      setImageUri(null);
      setLocalError('');
      dispatch(resetSubmitStatus());
      Alert.alert('Report submitted', 'Your incident has been saved to Supabase.');
      if (onNavigate) onNavigate('history');
    }
  }, [submitSuccess, dispatch, onNavigate]);

  const handleAttachPhoto = async () => {
    const result = await takePhotoEvidence();
    if (result.success && result.uri) {
      setImageUri(result.uri);
    } else if (result.error) {
      Alert.alert('Photo notice', result.error);
    }
  };

  const handleSubmit = () => {
    setLocalError('');
    dispatch(clearIncidentError());

    const check = validateReport({
      title,
      category,
      location: locationName,
      description,
    });

    if (!check.isValid) {
      setLocalError(check.error);
      return;
    }

    dispatch(
      createIncidentRequest({
        title,
        category,
        location: locationName,
        description,
        latitude: gpsData?.latitude || null,
        longitude: gpsData?.longitude || null,
        localPhotoUri: imageUri,
      })
    );
  };

  const displayError = localError || error;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>New incident report</Text>
      <Text style={styles.subheading}>
        Saved directly to Supabase with your current GPS coordinates.
      </Text>

      <CategoryPicker selectedCategory={category} onSelectCategory={setCategory} />

      <View style={styles.group}>
        <Text style={styles.label}>Incident title</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Broken streetlight near Gate 2"
          placeholderTextColor={COLORS.textMuted}
          value={title}
          onChangeText={setTitle}
          maxLength={80}
        />
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>Campus location</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Science Building · 2nd Floor"
          placeholderTextColor={COLORS.textMuted}
          value={locationName}
          onChangeText={setLocationName}
          maxLength={120}
        />
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Briefly describe what happened or what needs repair..."
          placeholderTextColor={COLORS.textMuted}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          maxLength={500}
        />
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>Photo evidence (optional)</Text>
        {imageUri ? (
          <View style={styles.previewBox}>
            <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
            <TouchableOpacity style={styles.removeBtn} onPress={() => setImageUri(null)}>
              <Text style={styles.removeBtnText}>Remove photo</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.photoPicker} onPress={handleAttachPhoto}>
            <Feather name="camera" size={18} color={COLORS.primary} />
            <Text style={styles.photoPickerText}>Attach camera or gallery photo</Text>
          </TouchableOpacity>
        )}
      </View>

      {displayError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{displayError}</Text>
        </View>
      ) : null}

      <TouchableOpacity
        style={[styles.submitBtn, submitting && styles.disabled]}
        onPress={handleSubmit}
        disabled={submitting}
        activeOpacity={0.85}
      >
        {submitting ? (
          <ActivityIndicator size="small" color={COLORS.white} />
        ) : (
          <Text style={styles.submitBtnText}>Submit report</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  heading: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  subheading: { fontSize: 12, color: COLORS.textMuted, marginTop: 2, marginBottom: 16 },
  errorBox: { backgroundColor: COLORS.dangerSoft, borderRadius: 12, padding: 12, marginBottom: 14 },
  errorText: { color: COLORS.danger, fontSize: 12 },
  group: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text,
  },
  textArea: { minHeight: 88, textAlignVertical: 'top' },
  photoPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.borderStrong,
    borderRadius: 12,
    paddingVertical: 14,
  },
  photoPickerText: { fontSize: 13, fontWeight: '600', color: COLORS.primary },
  previewBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 8,
    alignItems: 'center',
  },
  previewImage: { width: '100%', height: 170, borderRadius: 10 },
  removeBtn: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.dangerSoft,
  },
  removeBtnText: { color: COLORS.danger, fontSize: 12, fontWeight: '600' },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  submitBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  disabled: { opacity: 0.65 },
});
