// Redux Layer: Store Configuration (Assigned: Kirklan Caberte)
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import incidentReducer from './incidentReducer';

export const sagaMiddleware = createSagaMiddleware();
const store = createStore(incidentReducer, applyMiddleware(sagaMiddleware));

// Arwin will import rootSaga and call sagaMiddleware.run(rootSaga) in his branch.
export default store;
