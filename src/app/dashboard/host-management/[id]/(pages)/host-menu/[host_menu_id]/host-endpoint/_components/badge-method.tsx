import { Badge } from '@/components/atoms/badge';
import { MethodType } from '@/types/type';

interface BadgeMethodProps {
  value: MethodType | 'GET';
}

const getTypeMethod = (value: MethodType) => {
  switch (value) {
    case 'GET':
      return 'success';
    case 'PUT':
      return 'warning';
    case 'POST':
      return 'info';
    case 'PATCH':
      return 'warning';
    case 'DELETE':
      return 'danger';
    default:
      return 'success';
  }
};

export function BadgeMethod({ value }: BadgeMethodProps) {
  const variantType = getTypeMethod(value);

  return <Badge label={value} variant={variantType} />;
}
