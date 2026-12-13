import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import {
  AppButton,
  AppIcon,
  AppText,
  AppTextInput,
  ScreenContainer,
} from '@/components';
import { signIn } from '@/features/auth/authThunks';
import {
  loginSchema,
  type LoginFormValues,
} from '@/features/auth/validation/authSchemas';
import { useLoginMutation } from '@/features/auth/api/authApi';
import type { AuthStackParamList } from '@/navigation/types';
import { useAppDispatch } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;

function getSignInErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const { data } = error;

    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
    ) {
      return data.message;
    }
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error.message;
  }

  return 'Unable to sign in. Check your details and try again.';
}

export function LoginScreen({ navigation, route }: LoginScreenProps) {
  const dispatch = useAppDispatch();
  const { colors, spacing, radius, typography } = useTheme();
  const [login, { isLoading }] = useLoginMutation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { control, handleSubmit, reset } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: route.params?.username ?? '',
      password: '',
    },
  });

  useEffect(() => {
    const username = route.params?.username;

    if (username) {
      reset({ username, password: '' });
    }
  }, [reset, route.params?.username]);

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const session = await login(values).unwrap();
      await dispatch(signIn(session)).unwrap();
    } catch (error: unknown) {
      setSubmitError(getSignInErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenContainer
      backgroundImage={require('../../../../assets/wormhole.jpg')}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            width: '100%',
            maxWidth: spacing.xxl * 10,
            alignSelf: 'center',
            flexGrow: 1,
            justifyContent: 'center',
            padding: spacing.lg,
            gap: spacing.md,
          }}
        >
          <View
            style={{
              alignItems: 'center',
              gap: spacing.sm,
              marginBottom: spacing.md,
            }}
          >
            <View
              style={{
                width: spacing.xxl + spacing.md,
                height: spacing.xxl + spacing.md,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: colors.primary,
                borderRadius: radius.full,
                backgroundColor: colors.surface,
              }}
            >
              <AppIcon
                name="globe"
                size={typography.fontSize.xl}
                color={colors.primary}
              />
            </View>
            <AppText variant="heading" style={{ color: colors.text }}>
              Orbitra
            </AppText>
            <AppText variant="caption">Space &amp; Science Discovery</AppText>
          </View>

          <View style={{ alignItems: 'center', gap: spacing.xs }}>
            <AppText variant="heading">Welcome Back</AppText>
            <AppText variant="caption">
              Sign in to continue your space journey
            </AppText>
          </View>

          <View style={{ gap: spacing.md }}>
            <Controller
              control={control}
              name="username"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="Username"
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="username"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={(value) => {
                    field.onChange(value);
                    setSubmitError(null);
                  }}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="Password"
                  placeholder="Enter your password"
                  autoCapitalize="none"
                  autoComplete="current-password"
                  secureTextEntry={!passwordVisible}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={(value) => {
                    field.onChange(value);
                    setSubmitError(null);
                  }}
                  rightIcon={{
                    name: passwordVisible ? 'eye-off' : 'eye',
                    accessibilityLabel: passwordVisible
                      ? 'Hide password'
                      : 'Show password',
                    onPress: () => setPasswordVisible((visible) => !visible),
                  }}
                  errorMessage={
                    fieldState.error?.message ?? submitError ?? undefined
                  }
                />
              )}
            />

            <AppButton
              label="Login"
              loading={isLoading || isSubmitting}
              onPress={() => void handleSubmit(onSubmit)()}
            />
          </View>

          <View
            style={{
              gap: spacing.xs,
              padding: spacing.md,
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: radius.md,
              backgroundColor: colors.surface,
            }}
          >
            <AppText variant="caption" style={{ color: colors.primary }}>
              Demo credentials
            </AppText>
            <AppText variant="caption">Username: emilys</AppText>
            <AppText variant="caption">Password: emilyspass</AppText>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: spacing.xs,
            }}
          >
            <AppText variant="caption">Don’t have an account?</AppText>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel="Register for an account"
              onPress={() => navigation.navigate('Register')}
              hitSlop={spacing.sm}
              style={{
                minWidth: spacing.xxl,
                minHeight: spacing.xxl,
                justifyContent: 'center',
              }}
            >
              <AppText style={{ color: colors.primary }}>Register</AppText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
