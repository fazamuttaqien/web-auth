import { Button } from '../atoms/button';
import { Breadcrumbs } from '../molecules/breadcrumb/breadcrumb';

interface TopNavigationProps {
  paths: {
    label: string;
    href?: string;
  }[];
  buttonLabel: string;
  onButtonClick: () => void;
}

export const TopNavigationBar: React.FC<TopNavigationProps> = ({
  paths,
  buttonLabel,
  onButtonClick,
}) => {
  return (
    <div className="flex items-center gap-4 mb-6">
      <Button variant="outline-default" onClick={onButtonClick}>
        {buttonLabel}
      </Button>
      <Breadcrumbs paths={paths} />
    </div>
  );
};
