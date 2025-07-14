import { z } from 'zod';
import { DEFAULT_REQUIRED } from '../constant';

export const HostMenuSchema = z.object({
  host_menu_name: z
    .string({ required_error: `Host Menu Name ${DEFAULT_REQUIRED}` })
    .min(1, 'Host Name must be at least 1 character')
    .regex(/^[a-z-]+$/, {
      message:
        'Host Menu Name can only contain lowercase letters and hyphens (no spaces or special characters)',
    }),
  host_id: z.string().optional(),
});
