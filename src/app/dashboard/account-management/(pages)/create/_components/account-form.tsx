'use client';
import { Button } from '@/components/atoms/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/organisms/form';
import { Input } from '@/components/atoms/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { startTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

import { Eye, EyeOff } from 'lucide-react';
import { AccountSchema } from '@/schemas/account/account-schema';
import { Card } from '@/components/molecules/card';
import PageHeader from '@/components/molecules/header/page-header';

import { useMutationAddAcount } from '@/services/account-management/action';
import { useToast } from '@/hooks/use-toast';
import { ACCOUNT_ADD_PAGE } from '../../../constant/create';

type AccoutFormValue = z.infer<typeof AccountSchema>;

export default function AccountForm() {
  const [showPassword, setShowPassword] = useState(false);
  const defaultValues = {
    username: '',
    password: '',
  };
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<AccoutFormValue>({
    resolver: zodResolver(AccountSchema),
    defaultValues,
  });

  const mutationAdd = useMutationAddAcount();

  const onSubmit = async (data: AccoutFormValue) => {
    try {
      const payload = {
        username: data.username,
        password: data.password,
      };
      await mutationAdd.mutateAsync(payload);

      toast({
        variant: 'success',
        title: ACCOUNT_ADD_PAGE.FORM.TOAST.SUCCESS.title,
        description: ACCOUNT_ADD_PAGE.FORM.TOAST.SUCCESS.description,
      });
      form.reset();

      startTransition(() => {
        router.push(`/dashboard/account-management`);
      });
    } catch (error) {
      console.error('Error during add account:', error);
      toast({
        variant: 'destructive',
        title: ACCOUNT_ADD_PAGE.FORM.TOAST.ERROR.title,
        description: ACCOUNT_ADD_PAGE.FORM.TOAST.ERROR.description,
      });
    }
  };

  return (
    <>
      <Card className="p-4 mt-5">
        <PageHeader
          required
          className="mb-3"
          title={ACCOUNT_ADD_PAGE.FORM.HEADER.title}
          description={ACCOUNT_ADD_PAGE.FORM.HEADER.desc}
        />
        <Form {...form}>
          <form className="w-full space-y-5">
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input
                          type="username"
                          placeholder="Enter your username..."
                          disabled={mutationAdd.isSuccess || mutationAdd.isPending}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password..."
                            disabled={mutationAdd.isSuccess || mutationAdd.isPending}
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                            tabIndex={-1}
                            onKeyDown={form.handleSubmit(onSubmit)}
                          >
                            {showPassword ? (
                              <EyeOff
                                className="h-4 w-4 text-muted-foreground"
                                aria-hidden="true"
                              />
                            ) : (
                              <Eye className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                            )}
                            <span className="sr-only">
                              {showPassword ? 'Hide password' : 'Show password'}
                            </span>
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </form>
        </Form>
      </Card>
      <div className="flex justify-end my-5">
        <Button
          variant="primary"
          disabled={mutationAdd.isSuccess || mutationAdd.isPending}
          className="ml-auto font-semibold px-7"
          type="button"
          onClick={form.handleSubmit(onSubmit)}
        >
          Save
        </Button>
      </div>
    </>
  );
}
