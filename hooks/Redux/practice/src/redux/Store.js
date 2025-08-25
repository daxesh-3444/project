import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});


//steps: 
// create a store, 
//wrap app component under Provider,
// create a slice
// register reducer in store