'use client';
import { Button } from '@/components/atoms/button';
import PageHeader from '@/components/molecules/header/page-header';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { serviceType } from '@/types/type';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import StyleGuideFilter from './_components/table/filter';
import { columns } from './_components/table/column';

export default function DashboardStyleguide() {
  const [data, setData] = useState<serviceType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    function getData() {
      setIsLoading(true);
      const statuses = ['active_nice', 'inactive'];
      const name = ['paid', 'unpaid'];

      const data: serviceType[] = [];

      setTimeout(() => {
        for (let i = 0; i < 100; i++) {
          data.push({
            name: `Service ${i} ${name[Math.floor(Math.random() * name.length)]} `,
            id: Math.random().toString(36).substring(2, 11),
            status: statuses[Math.floor(Math.random() * statuses.length)] as serviceType['status'],
          });
        }
        setData(data);
        setIsLoading(false);
      }, 2000);

      return data;
    }

    getData();
  }, []);
  return (
    <>
      <PageHeader title="Styleguide" description="Manage your user here or you can add new user">
        <Button variant="outline-default">
          <Plus />
          New user
        </Button>
      </PageHeader>
      <AdvancedDataTable
        data={data}
        columns={columns}
        filter={(table) => <StyleGuideFilter table={table} />}
        isLoading={isLoading}
      />
    </>
  );
}
