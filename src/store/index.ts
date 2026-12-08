import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { APP_CONFIG } from '@/core/constants/appConstants';
import {
  authReducer,
  continueAsGuest,
  logoutAuthThunk,
  verifyOtpThunk,
} from '@/features/auth/store/authSlice';

export interface CartItemMeta {
  id: string;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  imageUrl: string;
  storeId: string;
  storeName: string;
}

interface AddStoreCartPayload {
  storeId: string;
  storeName: string;
  item: CartItemMeta;
  quantity?: number;
}

export type AppLanguage = 'en' | 'hi';

interface AppState {
  selectedTown: string;
  cartQuantities: Record<string, number>;
  cartStoreId: string | null;
  cartStoreName: string | null;
  cartItems: Record<string, CartItemMeta>;
  appliedPromoCode: string | null;
  language: AppLanguage;
  notificationsEnabled: boolean;
  isLoggedIn: boolean;
}

const initialState: AppState = {
  selectedTown: APP_CONFIG.defaultTown,
  cartQuantities: {},
  cartStoreId: null,
  cartStoreName: null,
  cartItems: {},
  appliedPromoCode: null,
  language: 'en',
  notificationsEnabled: true,
  isLoggedIn: true,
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
        delete state.cartItems[id];
        if (Object.keys(state.cartQuantities).length === 0) {
          state.cartStoreId = null;
          state.cartStoreName = null;
          state.appliedPromoCode = null;
        }
      } else {
        state.cartQuantities[id] = current - 1;
      }
    },
    addStoreCartItem(state, action: PayloadAction<AddStoreCartPayload>) {
      const { storeId, storeName, item, quantity = 1 } = action.payload;
      if (
        state.cartStoreId &&
        state.cartStoreId !== storeId &&
        Object.keys(state.cartQuantities).length > 0
      ) {
        return;
      }
      state.cartStoreId = storeId;
      state.cartStoreName = storeName;
      state.cartItems[item.id] = item;
      state.cartQuantities[item.id] = (state.cartQuantities[item.id] ?? 0) + quantity;
    },
    setStoreCartItemQuantity(state, action: PayloadAction<AddStoreCartPayload>) {
      const { storeId, storeName, item, quantity = 1 } = action.payload;
      if (
        state.cartStoreId &&
        state.cartStoreId !== storeId &&
        Object.keys(state.cartQuantities).length > 0
      ) {
        return;
      }
      if (quantity <= 0) {
        delete state.cartQuantities[item.id];
        delete state.cartItems[item.id];
        if (Object.keys(state.cartQuantities).length === 0) {
          state.cartStoreId = null;
          state.cartStoreName = null;
        }
        return;
      }
      state.cartStoreId = storeId;
      state.cartStoreName = storeName;
      state.cartItems[item.id] = item;
      state.cartQuantities[item.id] = quantity;
    },
    removeCartItem(state, action: PayloadAction<string>) {
      const id = action.payload;
      delete state.cartQuantities[id];
      delete state.cartItems[id];
      if (Object.keys(state.cartQuantities).length === 0) {
        state.cartStoreId = null;
        state.cartStoreName = null;
        state.appliedPromoCode = null;
      }
    },
    replaceCartWithStoreItem(state, action: PayloadAction<AddStoreCartPayload>) {
      const { storeId, storeName, item, quantity = 1 } = action.payload;
      state.cartQuantities = { [item.id]: quantity };
      state.cartItems = { [item.id]: item };
      state.cartStoreId = storeId;
      state.cartStoreName = storeName;
      state.appliedPromoCode = null;
    },
    setAppliedPromoCode(state, action: PayloadAction<string | null>) {
      state.appliedPromoCode = action.payload;
    },
    setLanguage(state, action: PayloadAction<AppLanguage>) {
      state.language = action.payload;
    },
    setNotificationsEnabled(state, action: PayloadAction<boolean>) {
      state.notificationsEnabled = action.payload;
    },
    setLoggedIn(state, action: PayloadAction<boolean>) {
      state.isLoggedIn = action.payload;
    },
    clearCart(state) {
      state.cartQuantities = {};
      state.cartItems = {};
      state.cartStoreId = null;
      state.cartStoreName = null;
      state.appliedPromoCode = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifyOtpThunk.fulfilled, (state) => {
        state.isLoggedIn = true;
      })
      .addCase(continueAsGuest, (state) => {
        state.isLoggedIn = false;
      })
      .addCase(logoutAuthThunk.fulfilled, (state) => {
        state.isLoggedIn = false;
      });
  },
});

export const {
  setSelectedTown,
  incrementCartItem,
  decrementCartItem,
  addStoreCartItem,
  setStoreCartItemQuantity,
  replaceCartWithStoreItem,
  removeCartItem,
  setAppliedPromoCode,
  setLanguage,
  setNotificationsEnabled,
  setLoggedIn,
  clearCart,
} = appSlice.actions;

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
