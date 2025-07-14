import { BaseTabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/base-tabs';
import React from 'react';

interface TabsProps {
  options: {
    value: string;
    label: string;
  }[];
  children: React.ReactNode;
}

const Tabs = ({ options, children }: TabsProps) => {
  return (
    <>
      <BaseTabs defaultValue={options[0]?.value} className="w-full">
        <TabsList className="w-full">
          {options.map((option) => (
            <TabsTrigger className="w-full" key={option.value} value={option.value}>
              {option.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="my-5">{children}</div>
      </BaseTabs>
    </>
  );
};

export default Tabs;
