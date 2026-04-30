import {configureStore} from '@reduxjs/toolkit';
import searchReducer from '../Features/search/searchSlice';
export const store = configureStore({
  reducer: {
   search: searchReducer,
  },
});