import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { FC } from 'react';

interface CustomAlertProps {
  variant?: 'destructive' | 'success' | 'info' | 'warning' | 'default';
  title: string;
  description: string;
}

const iconMap: Record<
  NonNullable<Exclude<CustomAlertProps['variant'], 'default'>>,
  React.ElementType
> = {
  destructive: AlertCircle,
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
};

export const CustomAlert: FC<CustomAlertProps> = ({ variant = 'default', title, description }) => {
  const Icon = iconMap[variant as keyof typeof iconMap] || Info;

  const variantClasses: Record<NonNullable<CustomAlertProps['variant']>, string> = {
    destructive: 'border-destructive/50 text-destructive dark:border-destructive',
    success: 'border-green-500 text-green-700',
    info: 'border-blue-500 text-blue-700',
    warning: 'border-yellow-500 text-yellow-700',
    default: '',
  };

  return (
    <Alert
      variant={
        variant === 'success' || variant === 'info' || variant === 'warning' ? 'default' : variant
      }
      className={variantClasses[variant]}
    >
      <Icon className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  );
};
