import { describe, expect, it } from '@jest/globals';
import { toAuthUser, toLoginResponse } from './authApi';
import type { AuthUser, LoginResponse } from '../types';

const apiUserWithExtraFields = {
  id: 1,
  username: 'emilys',
  email: 'emily@example.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  image: 'https://example.com/emily.jpg',
  password: 'should-not-enter-redux',
  refreshToken: 'should-not-enter-redux',
  address: { city: 'Example City' },
} as AuthUser & { password: string; refreshToken: string; address: object };

describe('auth API response normalization', () => {
  it('keeps only public profile fields from /auth/me and registration', () => {
    expect(toAuthUser(apiUserWithExtraFields)).toEqual({
      id: 1,
      username: 'emilys',
      email: 'emily@example.com',
      firstName: 'Emily',
      lastName: 'Johnson',
      image: 'https://example.com/emily.jpg',
    });
  });

  it('keeps the access token while dropping other API response fields', () => {
    expect(
      toLoginResponse({
        ...apiUserWithExtraFields,
        accessToken: 'demo-access-token',
      } as LoginResponse & { refreshToken: string; password: string }),
    ).toEqual({
      id: 1,
      username: 'emilys',
      email: 'emily@example.com',
      firstName: 'Emily',
      lastName: 'Johnson',
      image: 'https://example.com/emily.jpg',
      accessToken: 'demo-access-token',
    });
  });
});
