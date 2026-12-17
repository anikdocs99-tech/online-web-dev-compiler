import { configureStore } from '@reduxjs/toolkit'

import compilerSlice from './slices/CompilerSilce'

export const store = configureStore({
      reducer:{
        compilerSlice
      },
});

export type Rootstate = ReturnType<typeof store.getState>