'use client';

import { useEffect } from 'react';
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
      isAmritaCBStudent: false,
    },
  });

  const {
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = form;

  const isAmritaCBStudent = watch('isAmritaCBStudent');

  useEffect(() => {
    if (isAmritaCBStudent) {
      setValue('collegeName', 'Amrita Vishwa Vidyapeetham');
      setValue('collegeCity', 'Coimbatore');
    } else {
      setValue('collegeName', '');
      setValue('collegeCity', '');
    }
  }, [isAmritaCBStudent, setValue]);

  const onSubmit = (data: SignUpFormValues) => {
    console.log('Form Data:', data);
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2">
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

          <FormField
            name="collegeName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>College Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter your college name"
                    disabled={isAmritaCBStudent}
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
                    disabled={isAmritaCBStudent}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="col-span-2">
            <FormField
              name="isAmritaCBStudent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Are you an Amrita Coimbatore Student?</FormLabel>
                  <FormControl>
                    <input {...field} type="checkbox" className="ml-2" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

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
      </form>
    </Form>
  );
}
