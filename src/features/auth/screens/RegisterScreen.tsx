import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import {
  AppButton,
  AppIcon,
  AppText,
  AppTextInput,
  ScreenContainer,
} from '@/components';
import { useRegisterMutation } from '@/features/auth/api/authApi';
import {
  registerSchema,
  type RegisterFormValues,
} from '@/features/auth/validation/authSchemas';
import type { AuthStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';

type RegisterScreenProps = NativeStackScreenProps<
  AuthStackParamList,
  'Register'
>;

function getRegistrationErrorMessage(error: unknown): string {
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

  return 'Unable to create your account. Please try again.';
}

export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { colors, spacing, radius, typography } = useTheme();
  const [register, { isLoading }] = useRegisterMutation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successUsername, setSuccessUsername] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    if (!successUsername) {
      return;
    }

    const redirectTimer = setTimeout(() => {
      navigation.navigate('Login', { username: successUsername });
    }, 1200);

    return () => clearTimeout(redirectTimer);
  }, [navigation, successUsername]);

  const onSubmit = async (values: RegisterFormValues) => {
    setSubmitError(null);
    setIsSubmitting(true);

    const request = {
      firstName: values.firstName,
      lastName: values.lastName,
      username: values.username,
      email: values.email,
      password: values.password,
    };

    try {
      // DummyJSON simulates registration and does not persist created users.
      await register(request).unwrap();
      setSuccessUsername(values.username);
    } catch (error: unknown) {
      setSubmitError(getRegistrationErrorMessage(error));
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
            <AppText variant="heading">Orbitra</AppText>
            <AppText variant="caption">Explore the universe with us</AppText>
          </View>

          <View style={{ alignItems: 'center', gap: spacing.xs }}>
            <AppText variant="heading">Create Account</AppText>
            <AppText variant="caption">
              Join Orbitra and explore the universe
            </AppText>
          </View>

          {successUsername ? (
            <View
              accessibilityLiveRegion="polite"
              style={{
                padding: spacing.md,
                borderWidth: 1,
                borderColor: colors.success,
                borderRadius: radius.md,
                backgroundColor: colors.surface,
              }}
            >
              <AppText style={{ color: colors.success }}>
                Registration simulated. Returning to login…
              </AppText>
            </View>
          ) : null}

          <View style={{ gap: spacing.md }}>
            <Controller
              control={control}
              name="firstName"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="First Name"
                  placeholder="Enter your first name"
                  autoCapitalize="words"
                  autoComplete="given-name"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="lastName"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="Last Name"
                  placeholder="Enter your last name"
                  autoCapitalize="words"
                  autoComplete="family-name"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="username"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="Username"
                  placeholder="Choose a username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="username-new"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="Email"
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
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
                  placeholder="Create a password"
                  autoCapitalize="none"
                  autoComplete="new-password"
                  secureTextEntry={!passwordVisible}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                  rightIcon={{
                    name: passwordVisible ? 'eye-off' : 'eye',
                    accessibilityLabel: passwordVisible
                      ? 'Hide password'
                      : 'Show password',
                    onPress: () => setPasswordVisible((visible) => !visible),
                  }}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field, fieldState }) => (
                <AppTextInput
                  label="Confirm Password"
                  placeholder="Re-enter your password"
                  autoCapitalize="none"
                  autoComplete="new-password"
                  secureTextEntry={!confirmPasswordVisible}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                  rightIcon={{
                    name: confirmPasswordVisible ? 'eye-off' : 'eye',
                    accessibilityLabel: confirmPasswordVisible
                      ? 'Hide confirmation password'
                      : 'Show confirmation password',
                    onPress: () =>
                      setConfirmPasswordVisible((visible) => !visible),
                  }}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />

            {submitError ? (
              <AppText
                accessibilityLiveRegion="polite"
                variant="caption"
                style={{ color: colors.danger }}
              >
                {submitError}
              </AppText>
            ) : null}

            <AppButton
              label="Register"
              loading={isLoading || isSubmitting}
              disabled={Boolean(successUsername)}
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
              Demo account
            </AppText>
            <AppText variant="caption">
              DummyJSON doesn’t save new accounts. If your new account doesn’t
              work, log in with emilys / emilyspass.
            </AppText>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
