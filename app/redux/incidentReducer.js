// Redux Layer: Incident Reducer (Assigned: Kirklan Caberte)
// Pure function that updates global app state based on dispatched actions.
import {
  FETCH_INCIDENTS_REQUEST,
  FETCH_INCIDENTS_SUCCESS,
  FETCH_INCIDENTS_FAILURE,
  CREATE_INCIDENT_REQUEST,
  CREATE_INCIDENT_SUCCESS,
  CREATE_INCIDENT_FAILURE,
  UPDATE_STATUS_REQUEST,
  UPDATE_STATUS_SUCCESS,
  UPDATE_STATUS_FAILURE,
  DELETE_INCIDENT_REQUEST,
  DELETE_INCIDENT_SUCCESS,
  DELETE_INCIDENT_FAILURE,
  RESET_SUBMIT_STATUS,
  CLEAR_INCIDENT_ERROR,
} from './incidentActions.js';

export const initialState = {
  items: [],
  loading: false,
  submitting: false,
  submitSuccess: false,
  updatingId: null,
  error: null,
  lastSyncedAt: null,
};

export default function incidentReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_INCIDENTS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_INCIDENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
        lastSyncedAt: new Date().toISOString(),
      };
    case FETCH_INCIDENTS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case CREATE_INCIDENT_REQUEST:
      return { ...state, submitting: true, submitSuccess: false, error: null };
    case CREATE_INCIDENT_SUCCESS:
      return {
        ...state,
        submitting: false,
        submitSuccess: true,
        items: [action.payload, ...state.items],
      };
    case CREATE_INCIDENT_FAILURE:
      return { ...state, submitting: false, submitSuccess: false, error: action.payload };

    case UPDATE_STATUS_REQUEST:
      return { ...state, updatingId: action.payload.id, error: null };
    case UPDATE_STATUS_SUCCESS:
      return {
        ...state,
        updatingId: null,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
    case UPDATE_STATUS_FAILURE:
      return { ...state, updatingId: null, error: action.payload };

    case DELETE_INCIDENT_REQUEST:
      return { ...state, updatingId: action.payload, error: null };
    case DELETE_INCIDENT_SUCCESS:
      return {
        ...state,
        updatingId: null,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case DELETE_INCIDENT_FAILURE:
      return { ...state, updatingId: null, error: action.payload };

    case RESET_SUBMIT_STATUS:
      return { ...state, submitSuccess: false };
    case CLEAR_INCIDENT_ERROR:
      return { ...state, error: null };

    default:
      return state;
  }
}
