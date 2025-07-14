import { z } from 'zod';
import { DEFAULT_REQUIRED } from '../constant';

export const HostEndpointSchema = z.object({
  host_endpoint_name: z
    .string({ required_error: `Endpoint Name ${DEFAULT_REQUIRED}` })
    .min(1, 'Endpoint Name must be at least 1 character')
    .regex(
      /^\/[a-zA-Z0-9\-_/]*$/,
      'Must start with a slash (/) and only contain alphanumeric characters, hyphens (-), underscores (_), and slashes (/). No spaces or other special characters are allowed.',
    ),
  module_id: z.string().optional(),
});
