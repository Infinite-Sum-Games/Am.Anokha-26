'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { SignUpSchema, type SignUpFormValues } from '@/types/signUpTypes';
import { Loader2 } from 'lucide-react';

export function SignUpForm() {
  const [step, setStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      collegeName: '',
      collegeCity: '',
      isAmritaCB: false,
    },
    shouldFocusError: false,
  });

  const {
    handleSubmit,
    watch,
    setValue,
    reset,
    trigger,
    formState: { isSubmitting },
  } = form;

  const isAmritaCB = watch('isAmritaCB');

  useEffect(() => {
    if (isAmritaCB) {
      setValue('collegeName', 'Amrita Vishwa Vidyapeetham');
      setValue('collegeCity', 'Coimbatore');
    } else {
      setValue('collegeName', '');
      setValue('collegeCity', '');
    }
  }, [isAmritaCB, setValue]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const onSubmit = (data: SignUpFormValues) => {
    console.log('Form Data:', data);
    reset();
    setStep(0);
  };

  const nextStep = async () => {
    let validated = true;

    if (step === 0) {
      validated = await trigger(['name', 'email', 'phone']);
    } else if (step === 1) {
      validated = await trigger(['isAmritaCB', 'collegeName', 'collegeCity']);
    } else if (step === 2) {
      validated = await trigger(['password', 'confirmPassword']);
    }

    if (validated) setStep((s) => Math.min(s + 1, 2));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="md:hidden w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${((step + 1) / 3) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(step === 0 || !isMobile) && (
            <>
              <div className={isMobile ? 'col-span-1' : 'col-span-2'}>
                <FormField
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter your full name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your phone number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}

          {(step === 1 || !isMobile) && (
            <>
              <div className="md:col-span-2">
                <FormField
                  name="isAmritaCB"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Are you from Amrita Coimbatore ?</FormLabel>
                      <FormControl>
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={field.onChange}
                          className="ml-2"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                name="collegeName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>College Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter your college name"
                        disabled={isAmritaCB}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="collegeCity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>College City</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter your college city"
                        disabled={isAmritaCB}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}

          {(step === 2 || !isMobile) && (
            <>
              <FormField
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Enter your password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Confirm your password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}
        </div>

        <div className="flex justify-between pt-2 gap-2 md:hidden">
          {step > 0 ? (
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              className="w-full"
            >
              Back
            </Button>
          ) : (
            <div className="w-full" />
          )}

          {step < 2 ? (
            <Button type="button" onClick={nextStep} className="w-full">
              Next
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin" />
                </div>
              ) : (
                'Sign Up'
              )}
            </Button>
          )}
        </div>

        {!isMobile && (
          <div className="mt-4 flex justify-center">
            <Button
              type="submit"
              className="w-full max-w-xl"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin" />
                  Submitting...
                </div>
              ) : (
                'Sign Up'
              )}
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
}
