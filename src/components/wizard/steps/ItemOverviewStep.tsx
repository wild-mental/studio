'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { WizardStepWrapper } from '../WizardStepWrapper';
import { stepQuestions } from '@/lib/questions';
import { itemOverviewSchema } from '@/lib/schemas';

export default function ItemOverviewStep() {
  const { title, description, placeholder } = stepQuestions.itemOverview;

  return (
    <WizardStepWrapper
      stepId="itemOverview"
      title={title}
      description={description}
      schema={itemOverviewSchema}
    >
      <FormField
        name="overview"
        render={({ field }) => (
          <FormItem>
            <FormLabel>핵심 아이템 설명</FormLabel>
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
