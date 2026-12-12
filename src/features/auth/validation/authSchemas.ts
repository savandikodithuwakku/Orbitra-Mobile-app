import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const registerSchema = z
  .object({
    firstName: z.string().min(2, 'First name must be at least 2 characters.'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters.'),
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters.')
      .refine(
        (username) => !/\s/.test(username),
        'Username cannot contain spaces.',
      ),
    email: z.string().email('Please enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .refine(
        (password) => /[a-zA-Z]/.test(password),
        'Password must contain at least one letter.',
      )
      .refine(
        (password) => /[0-9]/.test(password),
        'Password must contain at least one number.',
      ),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords must match.',
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
