import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from './api/authApi';
import { clearSession, setSession, setStatus, setToken } from './authSlice';
import { deleteToken, getToken, saveToken } from './storage/tokenStorage';
import type { LoginResponse } from './types';

function isUnauthorizedError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null || !('status' in error)) {
    return false;
  }

  return error.status === 401 || error.status === 403;
}

export const signIn = createAsyncThunk<void, LoginResponse>(
  'auth/signIn',
  async (response, { dispatch }) => {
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
    dispatch(setStatus('checking'));

    let token: string | null;

    try {
      token = await getToken();
    } catch {
      dispatch(clearSession());
      dispatch(setStatus('restore-error'));
      return;
    }

    if (!token) {
      dispatch(clearSession());
      return;
    }

    dispatch(setToken(token));

    try {
      const user = await dispatch(
        authApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }),
      ).unwrap();

      dispatch(setSession({ user, token }));
    } catch (error: unknown) {
      if (isUnauthorizedError(error)) {
        try {
          await deleteToken();
        } catch {
          // Keep the UI session cleared even if secure storage is unavailable.
        }
        dispatch(clearSession());
        dispatch(authApi.util.resetApiState());
        return;
      }

      // A network/server failure cannot establish that the saved token expired.
      // Keep it in SecureStore so a retry after connectivity returns can restore it.
      dispatch(clearSession());
      dispatch(setStatus('restore-error'));
      dispatch(authApi.util.resetApiState());
    }
  },
);
