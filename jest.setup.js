require('react-native-reanimated').setUpTests();
require('@jest/globals').jest.mock(
  '@react-native-async-storage/async-storage',
  () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
require('@jest/globals').jest.mock('@expo/vector-icons', () => ({
  Feather: () => null,
}));
