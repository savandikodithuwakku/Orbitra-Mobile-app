import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from '../types';

export function toAuthUser(response: AuthUser): AuthUser {
  return {
    id: response.id,
    username: response.username,
    email: response.email,
    firstName: response.firstName,
    lastName: response.lastName,
    image: response.image,
  };
}

export function toLoginResponse(response: LoginResponse): LoginResponse {
  return {
    ...toAuthUser(response),
    accessToken: response.accessToken,
  };
}

type StateWithAuthToken = {
  auth: {
    token: string | null;
  };
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as StateWithAuthToken).auth.token;

      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }

      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: ({ username, password }) => ({
        url: '/auth/login',
        method: 'POST',
        body: { username, password, expiresInMins: 60 },
      }),
      transformResponse: toLoginResponse,
    }),
    getMe: builder.query<AuthUser, void>({
      query: () => '/auth/me',
      transformResponse: toAuthUser,
    }),
    register: builder.mutation<AuthUser, RegisterRequest>({
      query: (body) => ({
        url: '/users/add',
        method: 'POST',
        body,
      }),
      transformResponse: toAuthUser,
    }),
  }),
});

export const { useLoginMutation, useGetMeQuery, useRegisterMutation } = authApi;
