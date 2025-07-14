import { z } from 'zod';
import { DEFAULT_REQUIRED, DEFAULT_USERNAME_REQUIRED } from '../constant';

export const AccountSchema = z.object({
  username: z.string({ required_error: `${DEFAULT_USERNAME_REQUIRED}` }).min(5),
  password: z.string({ required_error: `password  ${DEFAULT_REQUIRED} ` }).min(5),
});
