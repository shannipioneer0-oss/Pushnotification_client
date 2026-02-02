import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./loginslice";
import pushreducer from "./pushnotification";
import groupReducer from "./group";
import schedulerReducer from "./scheduler";
import reportReducer from "./report";
import user_createReducer from "./user_create";
import dashboardReducer from "./dashboard";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { combineReducers } from "@reduxjs/toolkit";

const persistConfig = {
  key: "root",
  storage,
};

const rootReducer = combineReducers({
  auth: authReducer,
  pushnotification: pushreducer,
  group: groupReducer,
  schedule:schedulerReducer,
  report : reportReducer,
  user_create : user_createReducer,
  dashboard : dashboardReducer
});

//const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

//export const persistor = persistStore(store);
