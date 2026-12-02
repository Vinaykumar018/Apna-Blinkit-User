import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { APP_CONFIG } from '@/core/constants/appConstants';

interface AppState {
  selectedTown: string;
  cartQuantities: Record<string, number>;
}

const initialState: AppState = {
  selectedTown: APP_CONFIG.defaultTown,
  cartQuantities: {},
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setSelectedTown(state, action: PayloadAction<string>) {
      state.selectedTown = action.payload;
    },
    incrementCartItem(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.cartQuantities[id] = (state.cartQuantities[id] ?? 0) + 1;
    },
    decrementCartItem(state, action: PayloadAction<string>) {
      const id = action.payload;
      const current = state.cartQuantities[id] ?? 0;
      if (current <= 1) {
        delete state.cartQuantities[id];
      } else {
        state.cartQuantities[id] = current - 1;
      }
    },
  },
});

export const { setSelectedTown, incrementCartItem, decrementCartItem } = appSlice.actions;

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
