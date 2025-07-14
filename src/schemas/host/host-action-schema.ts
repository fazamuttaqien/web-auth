import { z } from 'zod';
import { DEFAULT_REQUIRED } from '../constant';

export const HostActionSchema = z.object({
  action_name: z
    .string({ required_error: `Action Name ${DEFAULT_REQUIRED}` })
    .min(1, 'Action Name must be at least 1 character')
    .regex(/^[a-z\-]+$/, 'Action Name must contain only lowercase letters and hyphens'),
  method: z
    .string({ required_error: `Method Name ${DEFAULT_REQUIRED}` })
    .min(1, `Method ${DEFAULT_REQUIRED}`),
  module_id: z.string().optional(),
  endpoint_id: z.union(
    [
      z
        .string()
        .regex(/^\d+$/, `Endpoint ID must be selected`)
        .min(1, `Endpoint ID ${DEFAULT_REQUIRED}`),
      z.number(),
    ],
    {
      required_error: `Endpoint ID ${DEFAULT_REQUIRED}`,
    },
  ),
});
