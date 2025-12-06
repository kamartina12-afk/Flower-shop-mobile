import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  preferences: {
    language: 'en' | 'es';
    notifications: boolean;
    biometrics: boolean;
    theme: 'light' | 'dark' | 'auto';
  };
  favorites: string[];
  addresses: {
    id: string;
    label: string;
    address: string;
    coordinates: { latitude: number; longitude: number };
  }[];
}

const initialState: UserState = {
  preferences: {
    language: 'en',
    notifications: true,
    biometrics: false,
    theme: 'auto',
  },
  favorites: [],
  addresses: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'en' | 'es'>) => {
      state.preferences.language = action.payload;
    },
    toggleNotifications: (state) => {
      state.preferences.notifications = !state.preferences.notifications;
    },
    toggleBiometrics: (state) => {
      state.preferences.biometrics = !state.preferences.biometrics;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'auto'>) => {
      state.preferences.theme = action.payload;
    },
    addFavorite: (state, action: PayloadAction<string>) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(id => id !== action.payload);
    },
    addAddress: (state, action: PayloadAction<UserState['addresses'][0]>) => {
      state.addresses.push(action.payload);
    },
    removeAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter(addr => addr.id !== action.payload);
    },
    loadUserPreferences: (state, action: PayloadAction<UserState['preferences']>) => {
      state.preferences = action.payload;
    },
  },
});

export const {
  setLanguage,
  toggleNotifications,
  toggleBiometrics,
  setTheme,
  addFavorite,
  removeFavorite,
  addAddress,
  removeAddress,
  loadUserPreferences,
} = userSlice.actions;

export default userSlice.reducer;
