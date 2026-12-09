// Redux Layer: Action Types & Creators (Assigned: Kirklan Caberte)
export const FETCH_INCIDENTS_REQUEST = 'incidents/FETCH_REQUEST';
export const FETCH_INCIDENTS_SUCCESS = 'incidents/FETCH_SUCCESS';
export const FETCH_INCIDENTS_FAILURE = 'incidents/FETCH_FAILURE';

export const CREATE_INCIDENT_REQUEST = 'incidents/CREATE_REQUEST';
export const CREATE_INCIDENT_SUCCESS = 'incidents/CREATE_SUCCESS';
export const CREATE_INCIDENT_FAILURE = 'incidents/CREATE_FAILURE';

export const UPDATE_STATUS_REQUEST = 'incidents/UPDATE_STATUS_REQUEST';
export const UPDATE_STATUS_SUCCESS = 'incidents/UPDATE_STATUS_SUCCESS';
export const UPDATE_STATUS_FAILURE = 'incidents/UPDATE_STATUS_FAILURE';

export const DELETE_INCIDENT_REQUEST = 'incidents/DELETE_REQUEST';
export const DELETE_INCIDENT_SUCCESS = 'incidents/DELETE_SUCCESS';
export const DELETE_INCIDENT_FAILURE = 'incidents/DELETE_FAILURE';

export const RESET_SUBMIT_STATUS = 'incidents/RESET_SUBMIT_STATUS';
export const CLEAR_INCIDENT_ERROR = 'incidents/CLEAR_ERROR';

export const fetchIncidentsRequest = () => ({ type: FETCH_INCIDENTS_REQUEST });
export const fetchIncidentsSuccess = (items) => ({ type: FETCH_INCIDENTS_SUCCESS, payload: items });
export const fetchIncidentsFailure = (error) => ({ type: FETCH_INCIDENTS_FAILURE, payload: error });

export const createIncidentRequest = (report) => ({ type: CREATE_INCIDENT_REQUEST, payload: report });
export const createIncidentSuccess = (item) => ({ type: CREATE_INCIDENT_SUCCESS, payload: item });
export const createIncidentFailure = (error) => ({ type: CREATE_INCIDENT_FAILURE, payload: error });

export const updateStatusRequest = (id, currentStatus) => ({
  type: UPDATE_STATUS_REQUEST,
  payload: { id, currentStatus },
});
export const updateStatusSuccess = (item) => ({ type: UPDATE_STATUS_SUCCESS, payload: item });
export const updateStatusFailure = (error) => ({ type: UPDATE_STATUS_FAILURE, payload: error });

export const deleteIncidentRequest = (id) => ({ type: DELETE_INCIDENT_REQUEST, payload: id });
export const deleteIncidentSuccess = (id) => ({ type: DELETE_INCIDENT_SUCCESS, payload: id });
export const deleteIncidentFailure = (error) => ({ type: DELETE_INCIDENT_FAILURE, payload: error });

export const resetSubmitStatus = () => ({ type: RESET_SUBMIT_STATUS });
export const clearIncidentError = () => ({ type: CLEAR_INCIDENT_ERROR });
