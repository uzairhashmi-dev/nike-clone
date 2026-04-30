import {configureStore} from '@reduxjs/toolkit';
import searchReducer from '../Features/Search/searchSlice';
export const store = configureStore({
  reducer: {
   search: searchReducer,
  },
});