import * as React from 'react';
import { SelectOption, SetState } from '@/types/type';
import { CheckIcon, ChevronDown, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/atoms/button';
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { FetchNextPageOptions } from '@tanstack/react-query';

export interface InputSelectProvided {
  options: SelectOption[];
  onValueChange?: (v: string) => void;
  placeholder: string;
  clearable: boolean;
  disabled: boolean;
  selectedValue: string;
  setSelectedValue: SetState<string>;
  isPopoverOpen: boolean;
  setIsPopoverOpen: SetState<boolean>;
  onOptionSelect: (v: string) => void;
  onClearAllOptions: () => void;
  manualSearch?: boolean;
  onSearch?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  searchQuery?: string;
}

export const InputSelect: React.FC<{
  options: SelectOption[];
  value?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  manualSearch?: boolean;
  onSearch?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  searchQuery?: string;
  children: (v: InputSelectProvided) => React.ReactNode;
  isLoading?: boolean;
  fetchNextPage?: (options?: FetchNextPageOptions) => Promise<unknown>;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
}> = ({
  options,
  value = '',
  onValueChange,
  placeholder = 'Select...',
  clearable = false,
  disabled = false,
  className,
  children,
  manualSearch = false,
  onSearch,
  searchQuery,
  isLoading,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
  ...restProps
}) => {
  const [selectedValue, setSelectedValue] = React.useState<string>(value);
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  // const [inputValue, debouncedValue, setInputValue] = useDebouncedState('', 500);

  const filteredOptions = React.useMemo(() => {
    if (manualSearch) return options;

    return options.filter((o) => o.label.toLowerCase().includes((searchQuery ?? '').toLowerCase()));
  }, [searchQuery, options, manualSearch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSearch) {
      onSearch(e);
    }
  };

  // React.useEffect(() => {
  //   if (onSearch && debouncedValue !== undefined && manualSearch) {
  //     onSearch(debouncedValue);
  //   }
  // }, [debouncedValue, onSearch]);

  const onOptionSelect = (option: string) => {
    setSelectedValue(option);
    onValueChange?.(option);
    setIsPopoverOpen(false);
  };

  const onClearAllOptions = () => {
    setSelectedValue('');
    onValueChange?.('');
    setIsPopoverOpen(false);
  };

  React.useEffect(() => {
    if (isPopoverOpen && value !== selectedValue) {
      setSelectedValue(value);
    }
  }, [isPopoverOpen]);

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <PopoverTrigger asChild>
        {children({
          options: filteredOptions,
          onValueChange,
          placeholder,
          clearable,
          disabled,
          selectedValue,
          setSelectedValue,
          isPopoverOpen,
          setIsPopoverOpen,
          onOptionSelect,
          onClearAllOptions,
          onSearch,
          searchQuery,
        })}
      </PopoverTrigger>
      <PopoverContent
        className={cn('w-auto p-0', className)}
        align="start"
        onEscapeKeyDown={() => setIsPopoverOpen(false)}
        {...restProps}
      >
        <Command>
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              className={cn(
                'flex h-9 w-full border-b border-b-slate-300 bg-transparent pl-9 pr-3 py-2 text-sm placeholder:text-muted-foreground',
                'focus:outline-none focus:ring-0',
              )}
              placeholder="Search name..."
              value={searchQuery}
              onChange={handleInputChange}
            />
          </div>

          {isLoading}
          <CommandList className="max-h-[unset] overflow-y-hidden">
            {isLoading ? (
              <div className="p-3 text-sm text-muted-foreground">Loading...</div>
            ) : filteredOptions.length === 0 ? (
              <div className="p-3 text-sm text-muted-foreground text-center">No results found.</div>
            ) : (
              <CommandGroup className="max-h-[20rem] min-h-[10rem] overflow-y-auto">
                {filteredOptions.map((option) => {
                  const isSelected = selectedValue === option.value;

                  return (
                    <CommandItem
                      key={option.value}
                      onSelect={() => onOptionSelect(option.value)}
                      className="cursor-pointer"
                    >
                      <div
                        className={cn(
                          'mr-1 flex h-4 w-4 items-center justify-center',
                          isSelected ? 'text-primary' : 'invisible',
                        )}
                      >
                        <CheckIcon className="w-4 h-4" />
                      </div>
                      {option.icon && (
                        <option.icon className="w-4 h-4 mr-2 text-muted-foreground" />
                      )}
                      <span>{option.label}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}
            <CommandSeparator />
            <CommandGroup>
              <div>
                {!isLoading && hasNextPage && manualSearch && (
                  <Button
                    variant="outline-default"
                    onClick={() => fetchNextPage?.()}
                    disabled={isFetchingNextPage}
                    className="w-full"
                  >
                    {isFetchingNextPage ? 'Loading...' : 'Load More'}
                  </Button>
                )}
                <div className="flex items-center justify-between">
                  {selectedValue && clearable && (
                    <>
                      <CommandItem
                        onSelect={onClearAllOptions}
                        className="justify-center flex-1 cursor-pointer"
                      >
                        Clear
                      </CommandItem>
                      <Separator orientation="vertical" className="flex h-full mx-2 min-h-6" />
                    </>
                  )}
                  <CommandItem
                    onSelect={() => setIsPopoverOpen(false)}
                    className="justify-center flex-1 max-w-full cursor-pointer"
                  >
                    Close
                  </CommandItem>
                </div>
              </div>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
InputSelect.displayName = 'InputSelect';

export const InputSelectTrigger = React.forwardRef<
  HTMLButtonElement,
  InputSelectProvided & {
    className?: string;
    children?: (v: SelectOption) => React.ReactNode;
    style?: React.CSSProperties;
  }
>(
  (
    {
      options,
      // onValueChange,
      placeholder,
      clearable,
      disabled,
      selectedValue,
      // setSelectedValue,
      // isPopoverOpen,
      setIsPopoverOpen,
      // onOptionSelect,
      onClearAllOptions,
      className,
      style,
      children,
    },
    ref,
  ) => {
    const onTogglePopover = () => {
      setIsPopoverOpen((prev) => !prev);
    };

    return (
      <Button
        ref={ref}
        onClick={onTogglePopover}
        variant="outline"
        type="button"
        disabled={disabled}
        className={cn(
          'flex h-11 w-full items-center justify-between p-1 [&_svg]:pointer-events-auto',
          'hover:bg-transparent',
          disabled && '[&_svg]:pointer-events-none disabled:bg-slate-100',
          className,
        )}
        style={style}
      >
        {selectedValue ? (
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-wrap items-center px-2">
              {[selectedValue].map((value, index) => {
                const option = options.find((o) => o.value === value);

                if (!option) {
                  return <div key={`${index}-${value}`}></div>;
                }

                if (children) {
                  return <div key={`${index}-${value}`}>{children(option)}</div>;
                }

                return (
                  <div key={`${index}-${value}`} className={cn('text-foreground')}>
                    {option?.icon && <option.icon className="mr-1 h-3.5 w-3.5" />}
                    {option?.label}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between">
              {selectedValue && clearable && (
                <>
                  <X
                    className={cn('mx-1 h-4 cursor-pointer text-muted-foreground')}
                    onClick={(e) => {
                      e.stopPropagation();
                      onClearAllOptions();
                    }}
                  />
                  <Separator orientation="vertical" className="flex h-full min-h-6" />
                </>
              )}
              <ChevronDown className="h-4 mx-1 cursor-pointer text-muted-foreground" />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full mx-auto">
            <span className="mx-3 text-sm text-muted-foreground">{placeholder}</span>
            <ChevronDown className="h-4 mx-1 cursor-pointer text-muted-foreground" />
          </div>
        )}
      </Button>
    );
  },
);
InputSelectTrigger.displayName = 'InputSelectTrigger';
