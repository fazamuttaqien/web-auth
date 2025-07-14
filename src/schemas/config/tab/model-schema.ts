import { z } from 'zod';
export const modelSchema = z.object({
  device: z.string({}),
  weight: z.string({}),
  cong: z.string({}),
});
