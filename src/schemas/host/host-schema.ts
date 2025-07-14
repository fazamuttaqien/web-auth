import { z } from 'zod';
import { DEFAULT_REQUIRED } from '../constant';

export const HostSchema = z.object({
  host_name: z
    .string({ required_error: `Host Name ${DEFAULT_REQUIRED}` })
    .min(1, 'Host Name must be at least 1 character')
    // .regex(/^[a-zA-Z-]+(,[a-zA-Z-]+)*$/, {
    //   message:
    //     'Host Name must be a comma-separated list without spaces and only contain letters or hyphens (numbers are not allowed)',
    // }),
    .regex(/^[a-z-]+$/, {
      message:
        'Host Name can only contain lowercase letters and hyphens (no spaces or special characters)',
    }),
  host_url: z
    .string({ required_error: `Host Url ${DEFAULT_REQUIRED}` })
    .url('Host Url must be a valid URL'),
});
