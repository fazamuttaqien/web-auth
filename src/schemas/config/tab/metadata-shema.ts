import { fieldConfig } from '@/types/type';
import { EMPTY_PATH, z, ZodType } from 'zod';

const metaDataSchema = (fields: fieldConfig[]) => {
  const shape = fields.reduce(
    (acc, field) => {
      let baseSchema;
      if (field.type === 'date') {
        baseSchema = z.date();
      } else {
        baseSchema = z.string({ required_error: `${field.label} ${EMPTY_PATH}` });
        acc[field.name] = field.required
          ? baseSchema.min(1, 'Min 1 Length')
          : baseSchema.optional();
      }

      return acc;
    },
    {} as Record<string, ZodType>,
  );
  return z.object(shape);
};

export default metaDataSchema;
