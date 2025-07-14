import { Metadata } from 'next';
import Link from 'next/link';
import AuthLoginForm from '@/components/organisms/sign-in/form';
import { buttonVariants } from '@/components/atoms/button';
import { cn } from '@/lib/utils';

import Image from 'next/image';
import { auth } from '@/services/auth';
import { redirect } from 'next/navigation';
import { BASE_PATH } from '@/configs/constant';

export const metadata: Metadata = {
  title: 'Authentication',
  description: 'Authentication forms built using the components.',
};

export default async function AuthenticationPage() {
  const session = await auth();

  // Jika tidak ada session, redirect ke login
  if (session && session?.accessToken) {
    redirect('/dashboard'); // Ganti path sesuai login page kamu
  }
  return (
    <>
      <div className="relative h-screen w-full flex-row items-center justify-center">
        <Link
          href="/examples/authentication"
          className={cn(
            buttonVariants({ variant: 'ghost' }),
            'absolute right-4 top-4 hidden md:right-8 md:top-8',
          )}
        >
          Login
        </Link>
        <div className="flex h-full items-center p-4 lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center p-6 space-y-6 sm:w-[500px] border rounded-3xl border-neutral-100">
            <div className="flex flex-col space-y-2 text-center">
              <div className="flex justify-center items-center">
                <Image
                  width={50}
                  height={50}
                  alt="TNI AU"
                  src={`/${BASE_PATH}/assets/logo/logo-au.svg`}
                />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight">Login to Web Auth</h1>
              <p className="text-sm text-muted-foreground">
                Enter your email and password to continue
              </p>
            </div>
            <AuthLoginForm />
          </div>
        </div>
      </div>
    </>
  );
}
