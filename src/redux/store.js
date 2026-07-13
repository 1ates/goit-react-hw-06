import { configureStore } from '@reduxjs/toolkit';
import contactsReducer from './contactsSlice.js';
import filtersReducer from './filtersSlice.js';
import storageModule from 'redux-persist/lib/storage';
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE, persistReducer, persistStore } from 'redux-persist';

const storage = storageModule.default ?? storageModule;

const contactsPersistConfig = {
  key: 'contacts',
  storage,
  whiteList: ['items'],
};

const persistedContactsReducer = persistReducer(contactsPersistConfig, contactsReducer);

export const store = configureStore({
  reducer: {
    contacts: persistedContactsReducer,
    filters: filtersReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
