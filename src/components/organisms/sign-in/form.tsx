'use client';
import { Button } from '@/components/atoms/button';
import { useRouter } from 'next/navigation';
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
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { signInFormSchema } from '@/schemas/auth/sign-in-schema';

import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type UserFormValue = z.infer<typeof signInFormSchema>;

export default function AuthLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const [loading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const defaultValues = {
    username: '',
    password: '',
  };
  const form = useForm<UserFormValue>({
    resolver: zodResolver(signInFormSchema),
    defaultValues,
  });

  const { toast } = useToast();

  const onSubmit = async (data: UserFormValue) => {
    setError('');

    setIsLoading(true);
    try {
      const result = await signIn('credentials', {
        username: data.username,
        password: data.password,
        redirect: false,
      });
      if (result?.error) {
        if (result?.error === 'CredentialsSignin') {
          setError('Invalid username or password');
        }
      } else {
        if (result?.ok) {
          toast({
            title: 'Sign in successful',
            description: 'You have successfully signed in.',
            variant: 'success',
          });
          router.push(callbackUrl ?? '/dashboard/host-management');
        }
      }
    } catch (error) {
      console.error('Error during sign-in:', error);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {error && <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">{error}</div>}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
          <div className="space-y-3">
            <div className="space-y-5">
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
                        disabled={loading}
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
                          disabled={loading}
                          {...field}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                          tabIndex={-1}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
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
            <div className="flex items-center justify-end">
              <Button
                type="button"
                variant={'link'}
                onClick={() => router.push('/#')}
                className="text-sm text-primary underline underline-offset-auto p-0"
              >
                Forgot Password?
              </Button>
            </div>
          </div>
          <Button disabled={loading} className="ml-auto mt-5 w-full" type="submit">
            Sign In
          </Button>
        </form>
      </Form>
    </>
  );
}
