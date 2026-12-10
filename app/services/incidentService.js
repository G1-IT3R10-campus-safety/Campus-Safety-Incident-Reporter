// Service Layer: Supabase CRUD & Photo Storage (Assigned: Junrey Roxas)
// Separates all database/API calls from UI components and Redux Sagas.
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { getNextStatus } from '../utils/validation';

const TABLE = 'incidents';
const BUCKET = 'incident-photos';

function assertConfigured() {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase key not set. Add EXPO_PUBLIC_SUPABASE_ANON_KEY in .env and restart Expo.');
  }
}

export async function fetchIncidents() {
  assertConfigured();
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

function decodeDataUri(dataUri) {
  const [header, base64Data] = dataUri.split(',');
  const mimeMatch = header.match(/data:(image\/[a-zA-Z0-9.+-]+);base64/);
  const contentType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const binary = atob(base64Data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return { bytes, contentType };
}

export async function uploadIncidentPhoto(localUri) {
  if (!localUri) return null;
  assertConfigured();

  let bytes;
  let contentType = 'image/jpeg';

  if (localUri.startsWith('data:')) {
    const decoded = decodeDataUri(localUri);
    bytes = decoded.bytes;
    contentType = decoded.contentType;
  } else {
    const response = await fetch(localUri);
    if (!response.ok) {
      throw new Error(`Could not read selected photo (HTTP ${response.status}).`);
    }
    const headerType = response.headers.get('content-type');
    if (headerType && headerType.startsWith('image/')) {
      contentType = headerType.split(';')[0];
    }
    bytes = new Uint8Array(await response.arrayBuffer());
  }

  if (!bytes || bytes.byteLength === 0) {
    throw new Error('Selected photo is empty.');
  }

  const ext = contentType.includes('png')
    ? 'png'
    : contentType.includes('webp')
    ? 'webp'
    : 'jpg';
  const filePath = `report-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, bytes, {
      contentType,
      upsert: false,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
  return data?.publicUrl || null;
}

export async function createIncident({ title, category, location, description, latitude, longitude, photoUrl }) {
  assertConfigured();
  const { data, error } = await supabase
    .from(TABLE)
    .insert([
      {
        title: title.trim(),
        category,
        location: location.trim(),
        description: description.trim(),
        status: 'Open',
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null,
        photo_url: photoUrl || null,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateIncidentStatus(id, currentStatus) {
  assertConfigured();
  const transition = getNextStatus(currentStatus);
  if (!transition) {
    throw new Error('Resolved incidents are locked and cannot be changed.');
  }

  const { data, error } = await supabase
    .from(TABLE)
    .update({ status: transition.next })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteIncident(id) {
  assertConfigured();
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw new Error(error.message);
  return id;
}
