import { z } from 'zod';
import { DEFAULT_REQUIRED, DEFAULT_USERNAME_REQUIRED } from '../constant';

export const UserSchema = z.object({
  username: z.string({ required_error: `${DEFAULT_USERNAME_REQUIRED}` }).min(5),
  password: z.string({ required_error: `password  ${DEFAULT_REQUIRED} ` }).min(5),
  email: z.string({ required_error: `Email ${DEFAULT_REQUIRED}` }).email('Invalid email address'),
  role: z
    .string({ required_error: `Role Name ${DEFAULT_REQUIRED}` })
    .min(1, `Role Name ${DEFAULT_REQUIRED}`),

  host: z
    .string({ required_error: `Host Name ${DEFAULT_REQUIRED}` })
    .min(1, `Host Name ${DEFAULT_REQUIRED}`),
});

export const UserUpdateSchema = z.object({
  username: z.string({ required_error: DEFAULT_USERNAME_REQUIRED }).min(5),
  password: z.string().optional(),
  email: z.string().email('Invalid email address').optional(),
  role: z.string({ required_error: `Role Name ${DEFAULT_REQUIRED}` }).min(1),
  host: z
    .string({ required_error: `Host Name ${DEFAULT_REQUIRED}` })
    .min(1)
    .optional(),
});
