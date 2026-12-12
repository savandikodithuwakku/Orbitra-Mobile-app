export type AuthUser = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = AuthUser & {
  accessToken: string;
};

export type RegisterRequest = {
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
};
