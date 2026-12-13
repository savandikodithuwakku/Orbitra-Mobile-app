import type { PropsWithChildren } from 'react';
import {
  ImageBackground,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/useTheme';

const spaceBackground = require('../../assets/space-background.jpg');

type ScreenContainerProps = PropsWithChildren<{
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
}>;

export function ScreenContainer({
  children,
  edges,
  style,
}: ScreenContainerProps) {
  const { colors, mode } = useTheme();

  return (
    <SafeAreaView
      edges={edges}
      style={[{ flex: 1, backgroundColor: colors.background }, style]}
    >
      <ImageBackground
        source={spaceBackground}
        resizeMode="cover"
        imageStyle={{ opacity: mode === 'dark' ? 0.55 : 0.18 }}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor:
              mode === 'dark'
                ? `${colors.background}B8`
                : `${colors.background}E6`,
          }}
        >
          {children}
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
