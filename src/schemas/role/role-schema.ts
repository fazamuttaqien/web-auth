import { z } from 'zod';
import { DEFAULT_REQUIRED, DEFAULT_USERNAME_REQUIRED } from '../constant';

export const RoleSchema = z.object({
  role_name: z
    .string({ required_error: `${DEFAULT_USERNAME_REQUIRED}` })
    .min(1, { message: 'Role name cannot be empty' })
    .regex(/^[a-z-]+$/, {
      message: 'Only lowercase letters and hyphens are allowed. No spaces or special characters.',
    }),
  description: z.string().optional(),
  host: z
    .string({ required_error: `Host Name ${DEFAULT_REQUIRED}` })
    .min(1, `Host Name ${DEFAULT_REQUIRED}`),
});

// export const UserUpdateSchema = z.object({
//   username: z.string({ required_error: DEFAULT_USERNAME_REQUIRED }).min(5),
//   password: z.string().min(5).optional(),
//   email: z.string().email('Invalid email address').optional(),
//   role: z.string({ required_error: `Role Name ${DEFAULT_REQUIRED}` }).min(1),
//   host: z
//     .string({ required_error: `Host Name ${DEFAULT_REQUIRED}` })
//     .min(1)
//     .optional(),
// });
