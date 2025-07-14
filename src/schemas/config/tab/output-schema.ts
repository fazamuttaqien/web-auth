import { DEFAULT_REQUIRED } from '@/schemas/constant';
import { z } from 'zod';
export const outputTabSchema = z.object({
  url_dashboard: z.string({}),
  save_video: z.boolean(),
  resize_factor: z.string({}),
});
