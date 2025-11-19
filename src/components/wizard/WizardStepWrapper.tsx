'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useWizardStore } from '@/lib/store';
import { useAutoSave, type AutoSaveStatus } from '@/hooks/useAutoSave';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import type { z } from 'zod';
import type { StepId } from '@/lib/types';

interface WizardStepWrapperProps<T extends z.ZodType<any, any>> {
  stepId: StepId;
  title: string;
  description: string;
  schema: T;
  children: React.ReactNode;
  isLastStep?: boolean;
}

const SaveStatusIndicator = React.memo(function SaveStatusIndicator({ status }: { status: AutoSaveStatus }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground transition-colors">
      {status === 'saving' && <>
        <div className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse"></div>
        <span>저장 중...</span>
      </>}
      {status === 'saved' && <>
        <div className="h-2 w-2 rounded-full bg-green-500"></div>
        <span>저장됨</span>
      </>}
      {status === 'idle' && <>
        <div className="h-2 w-2 rounded-full bg-gray-400"></div>
        <span>변경사항 있음</span>
      </>}
       {status === 'error' && <>
        <div className="h-2 w-2 rounded-full bg-red-500"></div>
        <span>저장 실패</span>
      </>}
    </div>
  );
});


export function WizardStepWrapper<T extends z.ZodType<any, any>>({
  stepId,
  title,
  description,
  schema,
  children,
  isLastStep = false,
}: WizardStepWrapperProps<T>) {
  const { currentStepIndex, setCurrentStepIndex, formData, updateFormData } = useWizardStore();
  const defaultValues = formData[stepId as keyof typeof formData];

  const form = useForm<z.infer<T>>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const watchedValues = form.watch();

  const autoSaveStatus = useAutoSave({
    value: watchedValues,
    onSave: (value) => updateFormData(stepId, value),
  });

  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setPortalContainer(document.getElementById('autosave-status-container'));
  }, []);

  const handleNext = () => {
    form.trigger().then((isValid) => {
      if (isValid) {
        setCurrentStepIndex(currentStepIndex + 1);
      }
    });
  };

  const handlePrev = () => {
    setCurrentStepIndex(currentStepIndex - 1);
  };

  return (
    <Card>
      {portalContainer && createPortal(<SaveStatusIndicator status={autoSaveStatus} />, portalContainer)}
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
            {children}
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handlePrev} disabled={currentStepIndex === 0}>
                <ArrowLeft className="mr-2 h-4 w-4" /> 이전
              </Button>
              {!isLastStep && (
                 <Button onClick={handleNext}>
                   다음 <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
