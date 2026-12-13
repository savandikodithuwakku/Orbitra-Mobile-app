import { configureStore } from '@reduxjs/toolkit';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { authApi } from './api/authApi';
import authReducer from './authSlice';
import { restoreSession } from './authThunks';
import { deleteToken, getToken } from './storage/tokenStorage';
import type { AuthUser } from './types';

jest.mock('./storage/tokenStorage', () => ({
  saveToken: jest.fn(),
  getToken: jest.fn(),
  deleteToken: jest.fn(),
}));

const savedUser: AuthUser = {
  id: 1,
  username: 'emilys',
  email: 'emily@example.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  image: 'https://example.com/emily.jpg',
};

function createTestStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      [authApi.reducerPath]: authApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(authApi.middleware),
  });
}

function mockGetMe(result: Promise<AuthUser>): void {
  const requestThunk = () => ({ unwrap: () => result });
  jest
    .spyOn(authApi.endpoints.getMe, 'initiate')
    .mockReturnValue(requestThunk as never);
}

describe('restoreSession', () => {
  beforeEach(() => {
    jest.mocked(getToken).mockResolvedValue('saved-access-token');
    jest.mocked(deleteToken).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.mocked(getToken).mockReset();
    jest.mocked(deleteToken).mockReset();
  });

  it('restores a valid user session from the secure token', async () => {
    mockGetMe(Promise.resolve(savedUser));
    const testStore = createTestStore();

    await testStore.dispatch(restoreSession());

    expect(testStore.getState().auth).toEqual({
      user: savedUser,
      token: 'saved-access-token',
      status: 'authenticated',
    });
    expect(deleteToken).not.toHaveBeenCalled();
  });

  it('keeps the secure token and offers retry after a network failure', async () => {
    mockGetMe(Promise.reject({ status: 'FETCH_ERROR', error: 'offline' }));
    const testStore = createTestStore();

    await testStore.dispatch(restoreSession());

    expect(testStore.getState().auth).toEqual({
      user: null,
      token: null,
      status: 'restore-error',
    });
    expect(deleteToken).not.toHaveBeenCalled();
  });

  it('deletes a token rejected by the authentication API', async () => {
    mockGetMe(
      Promise.reject({ status: 401, data: { message: 'Unauthorized' } }),
    );
    const testStore = createTestStore();

    await testStore.dispatch(restoreSession());

    expect(deleteToken).toHaveBeenCalledTimes(1);
    expect(testStore.getState().auth).toEqual({
      user: null,
      token: null,
      status: 'unauthenticated',
    });
  });

  it('shows a retry state if secure token storage cannot be read', async () => {
    jest
      .mocked(getToken)
      .mockRejectedValue(new Error('SecureStore unavailable'));
    const testStore = createTestStore();

    await testStore.dispatch(restoreSession());

    expect(testStore.getState().auth.status).toBe('restore-error');
  });
});
