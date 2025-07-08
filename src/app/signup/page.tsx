'use client';

import { Suspense } from 'react';
import { SignUpForm } from '@/components/signup/SignUpForm';
import { SignUpFormSkeleton } from '@/components/signup/SignUpFormSkeleton';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-xl">
        <CardHeader className="flex flex-row items-center justify-between md:pb-1">
          <CardTitle className="font-bold text-2xl">
            <span className="block md:hidden">Sign Up</span>
            <span className="hidden md:block">Sign Up for Anokha 2025</span>
          </CardTitle>
          <Image
            src="/anokha-logo.svg"
            alt="Anokha Logo"
            width={40}
            height={40}
            className="object-contain"
          />
        </CardHeader>
        <CardContent>
          <Suspense fallback={<SignUpFormSkeleton />}>
            <SignUpForm />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
