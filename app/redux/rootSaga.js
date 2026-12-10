// Redux-Saga Layer: Root Saga (Assigned: Arwin Ambag)
import { all } from 'redux-saga/effects';
import incidentSaga from './incidentSaga';

export default function* rootSaga() {
  yield all([incidentSaga()]);
}
