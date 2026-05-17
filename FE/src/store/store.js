import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { userApi } from "../features/apis/userApi";
import { appointmentApi } from "../features/apis/appointmentApi";

const rootReducer = combineReducers({
  [userApi.reducerPath]: userApi.reducer,
  [appointmentApi.reducerPath]: appointmentApi.reducer,
});

export const store = configureStore({
  reducer: rootReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userApi.middleware)
      .concat(appointmentApi.middleware),
});
