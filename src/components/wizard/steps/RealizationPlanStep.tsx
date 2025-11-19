'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { WizardStepWrapper } from '../WizardStepWrapper';
import { stepQuestions } from '@/lib/questions';
import { realizationPlanSchema } from '@/lib/schemas';

export default function RealizationPlanStep() {
  const { title, description, placeholder } = stepQuestions.realizationPlan;

  return (
    <WizardStepWrapper
      stepId="realizationPlan"
      title={title}
      description={description}
      schema={realizationPlanSchema}
    >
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
    </WizardStepWrapper>
  );
}
