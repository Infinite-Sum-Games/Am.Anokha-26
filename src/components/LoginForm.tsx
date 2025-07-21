import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { LoginFormValues } from '@/types/login';

interface LoginFormProps {
  form: UseFormReturn<LoginFormValues>;
  onSubmit: (values: LoginFormValues) => void;
  isSubmitting: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  form,
  onSubmit,
  isSubmitting,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 w-full max-w-md mx-auto pt-2 pb-6 px-6 glass"
    >
      <div className="flex items-center justify-center mb-2">
        <Image
          src="/logo_w.png"
          alt="Anokha Logo"
          width={200}
          height={150}
          priority
        />
      </div>
      <h2 className="text-2xl font-bold text-center text-anokha-accent tech-heading">
        Login
      </h2>
      <p className="text-center text-anokha-blue-400 mb-6">Welcome back</p>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="email@example.com"
          {...register('email')}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-sm text-anokha-blue-400 hover:text-anokha-accent hover:underline transition-colors"
        >
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        className="w-full"
        variant="default"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Logging in…' : 'Log in'}
      </Button>

      <p className="text-center text-sm text-anokha-blue-400">
        Don’t have an account?{' '}
        <Link
          href="/register"
          className="text-anokha-accent hover:underline hover:text-anokha-blue-400 transition-colors"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
};
