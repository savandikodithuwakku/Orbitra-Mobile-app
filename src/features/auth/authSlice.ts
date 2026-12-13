import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import type { AuthUser } from './types';

export type AuthStatus =
  'checking' | 'authenticated' | 'unauthenticated' | 'restore-error';

export type AuthState = {
  user: AuthUser | null;
  token: string | null;
  status: AuthStatus;
};

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'checking',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>,
    ) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = 'authenticated';
    },
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    clearSession(state) {
      state.user = null;
      state.token = null;
      state.status = 'unauthenticated';
    },
    setStatus(state, action: PayloadAction<AuthStatus>) {
      state.status = action.payload;
    },
  },
});

export const { setSession, setToken, clearSession, setStatus } =
  authSlice.actions;
export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectAuthToken = (state: RootState) => state.auth.token;
export const selectAuthStatus = (state: RootState) => state.auth.status;

export default authSlice.reducer;
