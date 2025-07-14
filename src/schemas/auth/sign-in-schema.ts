import { z } from 'zod';
import { DEFAULT_REQUIRED, DEFAULT_USERNAME_REQUIRED } from '../constant';

export const signInFormSchema = z.object({
  username: z.string({ required_error: `${DEFAULT_USERNAME_REQUIRED}` }).min(1),
  password: z.string({ required_error: `password  ${DEFAULT_REQUIRED} ` }).min(1),
});
