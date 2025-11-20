'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { stepQuestions } from '@/lib/questions';

export default function RealizationPlanStep() {
  const { placeholder } = stepQuestions.realizationPlan;

  return (
      <FormField
        name="plan"
        render={({ field }) => (
          <FormItem>
            <FormLabel>실현 방안</FormLabel>
            <FormControl>
              <Textarea
                {...field}
                rows={10}
                placeholder={placeholder}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
  );
}
