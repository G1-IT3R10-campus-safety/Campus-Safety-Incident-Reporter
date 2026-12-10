// Redux Layer: Store Configuration (Connected with Arwin's Root Saga)
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import incidentReducer from './incidentReducer';
import rootSaga from './rootSaga';

export const sagaMiddleware = createSagaMiddleware();
const store = createStore(incidentReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(rootSaga);

export default store;
