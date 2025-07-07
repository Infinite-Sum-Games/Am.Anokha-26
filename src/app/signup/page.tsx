'use client';

import { Suspense } from 'react';
import { SignUpForm } from '@/components/signup/SignUpForm';
import { SignUpFormSkeleton } from '@/components/signup/SignUpFormSkeleton';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-xl">
        <CardHeader className="pb-3">
          <CardTitle className="font-bold text-center text-xl">
            Sign Up
          </CardTitle>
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
