'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { type SignUpFormValues, SignUpSchema } from '@/types/signUpTypes';
import { SignUpFormDesktop } from './SignUpFormDesktop';
import { SignUpFormMobile } from './SignUpFormMobile';

export function SignUpForm() {
  const [step, setStep] = useState(0);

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
    watch,
    setValue,
    reset,
    trigger,
    formState: { isSubmitting },
  } = form;

  const isAmritaCB = watch('isAmritaCB') ?? false;

  useEffect(() => {
    if (isAmritaCB) {
      setValue('collegeName', 'Amrita Vishwa Vidyapeetham');
      setValue('collegeCity', 'Coimbatore');
    } else {
      setValue('collegeName', '');
      setValue('collegeCity', '');
    }
  }, [isAmritaCB, setValue]);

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
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="block md:hidden">
          <SignUpFormMobile
            form={form}
            step={step}
            nextStep={nextStep}
            prevStep={prevStep}
            isSubmitting={isSubmitting}
            isAmritaCB={isAmritaCB}
          />
        </div>
        <div className="hidden md:block">
          <SignUpFormDesktop
            form={form}
            isSubmitting={isSubmitting}
            isAmritaCB={isAmritaCB}
          />
        </div>
      </form>
    </Form>
  );
}
