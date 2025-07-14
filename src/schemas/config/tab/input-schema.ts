import { DEFAULT_REQUIRED } from '@/schemas/constant';
import { z } from 'zod';
export const inputTabSchema = z.object({
  video_source: z.string({}),
  max_fps: z.number({}),
  resize_factor: z.string({}),
});
