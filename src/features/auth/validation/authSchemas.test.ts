import { describe, expect, it } from '@jest/globals';
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from './authSchemas';

const validLogin: LoginFormValues = {
  username: 'orbitUser',
  password: 'rocket1',
};

const validRegister: RegisterFormValues = {
  firstName: 'Alex',
  lastName: 'Carter',
  username: 'alexCarter',
  email: 'alex@example.com',
  password: 'Orbit1234',
  confirmPassword: 'Orbit1234',
};

type ValidationResult =
  | ReturnType<typeof loginSchema.safeParse>
  | ReturnType<typeof registerSchema.safeParse>;

function expectIssue(
  result: ValidationResult,
  field: string,
  expectedMessage: string,
) {
  expect(result.success).toBe(false);

  if (result.success) {
    throw new Error('Expected validation to fail.');
  }

  const issue = result.error.issues.find((item) => item.path[0] === field);
  expect(issue?.message).toBe(expectedMessage);
}

describe('loginSchema', () => {
  it('accepts valid login values', () => {
    expect(loginSchema.safeParse(validLogin).success).toBe(true);
  });

  it('requires a username of at least three characters', () => {
    expectIssue(
      loginSchema.safeParse({ ...validLogin, username: 'ab' }),
      'username',
      'Username must be at least 3 characters.',
    );
  });

  it('requires a password of at least six characters', () => {
    expectIssue(
      loginSchema.safeParse({ ...validLogin, password: 'pass1' }),
      'password',
      'Password must be at least 6 characters.',
    );
  });
});

describe('registerSchema', () => {
  it('accepts valid registration values', () => {
    expect(registerSchema.safeParse(validRegister).success).toBe(true);
  });

  it('requires a first name of at least two characters', () => {
    expectIssue(
      registerSchema.safeParse({ ...validRegister, firstName: 'A' }),
      'firstName',
      'First name must be at least 2 characters.',
    );
  });

  it('requires a last name of at least two characters', () => {
    expectIssue(
      registerSchema.safeParse({ ...validRegister, lastName: 'C' }),
      'lastName',
      'Last name must be at least 2 characters.',
    );
  });

  it('requires a username of at least three characters', () => {
    expectIssue(
      registerSchema.safeParse({ ...validRegister, username: 'ab' }),
      'username',
      'Username must be at least 3 characters.',
    );
  });

  it('rejects usernames containing spaces', () => {
    expectIssue(
      registerSchema.safeParse({ ...validRegister, username: 'alex carter' }),
      'username',
      'Username cannot contain spaces.',
    );
  });

  it('requires a valid email address', () => {
    expectIssue(
      registerSchema.safeParse({ ...validRegister, email: 'alex-at-example' }),
      'email',
      'Please enter a valid email address.',
    );
  });

  it('requires a password of at least eight characters', () => {
    expectIssue(
      registerSchema.safeParse({
        ...validRegister,
        password: 'Orbit1',
        confirmPassword: 'Orbit1',
      }),
      'password',
      'Password must be at least 8 characters.',
    );
  });

  it('requires a password to contain a letter', () => {
    expectIssue(
      registerSchema.safeParse({
        ...validRegister,
        password: '12345678',
        confirmPassword: '12345678',
      }),
      'password',
      'Password must contain at least one letter.',
    );
  });

  it('requires a password to contain a number', () => {
    expectIssue(
      registerSchema.safeParse({
        ...validRegister,
        password: 'abcdefgh',
        confirmPassword: 'abcdefgh',
      }),
      'password',
      'Password must contain at least one number.',
    );
  });

  it('requires confirmation of the password', () => {
    expectIssue(
      registerSchema.safeParse({
        ...validRegister,
        confirmPassword: '',
      }),
      'confirmPassword',
      'Please confirm your password.',
    );
  });

  it('requires the confirmation to match the password', () => {
    expectIssue(
      registerSchema.safeParse({
        ...validRegister,
        confirmPassword: 'Different123',
      }),
      'confirmPassword',
      'Passwords must match.',
    );
  });
});
