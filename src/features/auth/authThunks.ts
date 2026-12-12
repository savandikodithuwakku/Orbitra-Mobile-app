import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from './api/authApi';
import { clearSession, setSession, setStatus, setToken } from './authSlice';
import { deleteToken, getToken, saveToken } from './storage/tokenStorage';
import type { LoginRequest } from './types';

export const signIn = createAsyncThunk<void, LoginRequest>(
  'auth/signIn',
  async (credentials, { dispatch }) => {
    const response = await dispatch(
      authApi.endpoints.login.initiate(credentials),
    ).unwrap();
    const { accessToken, ...user } = response;

    await saveToken(accessToken);
    dispatch(setSession({ user, token: accessToken }));
  },
);

export const signOut = createAsyncThunk<void>(
  'auth/signOut',
  async (_argument, { dispatch }) => {
    try {
      await deleteToken();
    } finally {
      dispatch(clearSession());
      dispatch(authApi.util.resetApiState());
    }
  },
);

export const restoreSession = createAsyncThunk<void>(
  'auth/restoreSession',
  async (_argument, { dispatch }) => {
    let token: string | null;

    try {
      token = await getToken();
    } catch {
      dispatch(clearSession());
      return;
    }

    if (!token) {
      dispatch(clearSession());
      return;
    }

    dispatch(setStatus('checking'));
    dispatch(setToken(token));

    try {
      const user = await dispatch(
        authApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }),
      ).unwrap();

      dispatch(setSession({ user, token }));
    } catch {
      try {
        await deleteToken();
      } finally {
        dispatch(clearSession());
        dispatch(authApi.util.resetApiState());
      }
    }
  },
);
