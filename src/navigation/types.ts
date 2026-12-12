import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: { username?: string } | undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Details: { articleId: number };
};

export type AppTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  Favourites: undefined;
  Profile: undefined;
};

export type RootParamList = AuthStackParamList & AppTabParamList;

declare global {
  // React Navigation requires this namespace for global route typing.
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends AuthStackParamList, AppTabParamList {}
  }
}
