// Redux-Saga Layer: Async Workers & Watchers (Assigned: Arwin Ambag)
// Intercepts dispatched request actions and calls Supabase via incidentService.
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  FETCH_INCIDENTS_REQUEST,
  CREATE_INCIDENT_REQUEST,
  UPDATE_STATUS_REQUEST,
  DELETE_INCIDENT_REQUEST,
  fetchIncidentsSuccess,
  fetchIncidentsFailure,
  createIncidentSuccess,
  createIncidentFailure,
  updateStatusSuccess,
  updateStatusFailure,
  deleteIncidentSuccess,
  deleteIncidentFailure,
} from './incidentActions';
import {
  fetchIncidents,
  uploadIncidentPhoto,
  createIncident,
  updateIncidentStatus,
  deleteIncident,
} from '../services/incidentService';

function* fetchIncidentsWorker() {
  try {
    const items = yield call(fetchIncidents);
    yield put(fetchIncidentsSuccess(items));
  } catch (err) {
    yield put(fetchIncidentsFailure(err.message || 'Failed to load incidents.'));
  }
}

function* createIncidentWorker(action) {
  try {
    const { localPhotoUri, ...reportFields } = action.payload;
    let photoUrl = null;

    if (localPhotoUri) {
      try {
        photoUrl = yield call(uploadIncidentPhoto, localPhotoUri);
      } catch (uploadErr) {
        console.warn('Photo upload skipped:', uploadErr.message);
      }
    }

    const created = yield call(createIncident, { ...reportFields, photoUrl });
    yield put(createIncidentSuccess(created));
  } catch (err) {
    yield put(createIncidentFailure(err.message || 'Failed to submit report.'));
  }
}

function* updateStatusWorker(action) {
  try {
    const { id, currentStatus } = action.payload;
    const updated = yield call(updateIncidentStatus, id, currentStatus);
    yield put(updateStatusSuccess(updated));
  } catch (err) {
    yield put(updateStatusFailure(err.message || 'Failed to update status.'));
  }
}

function* deleteIncidentWorker(action) {
  try {
    const deletedId = yield call(deleteIncident, action.payload);
    yield put(deleteIncidentSuccess(deletedId));
  } catch (err) {
    yield put(deleteIncidentFailure(err.message || 'Failed to delete incident.'));
  }
}

export default function* incidentSaga() {
  yield takeLatest(FETCH_INCIDENTS_REQUEST, fetchIncidentsWorker);
  yield takeLatest(CREATE_INCIDENT_REQUEST, createIncidentWorker);
  yield takeLatest(UPDATE_STATUS_REQUEST, updateStatusWorker);
  yield takeLatest(DELETE_INCIDENT_REQUEST, deleteIncidentWorker);
}
