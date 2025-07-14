import Avatar from '../atoms/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

const Account = () => {
  const name = 'Anjayani Mengerikanasdas das dsa d adsadsadasdsa';

  return (
    <>
      <div className="flex justify-center items-center gap-2">
        <Avatar />
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-normal font-semibold text-neutral-300 truncate max-w-[150px]">
                {name}
              </h1>
            </TooltipTrigger>
            <TooltipContent align="center" side="bottom" sideOffset={8}>
              {name}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </>
  );
};

export default Account;
