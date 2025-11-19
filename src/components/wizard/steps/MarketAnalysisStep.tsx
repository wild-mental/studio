'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { WizardStepWrapper } from '../WizardStepWrapper';
import { stepQuestions } from '@/lib/questions';
import { marketAnalysisSchema } from '@/lib/schemas';

export default function MarketAnalysisStep() {
  const { title, description, placeholder } = stepQuestions.marketAnalysis;

  return (
    <WizardStepWrapper
      stepId="marketAnalysis"
      title={title}
      description={description}
      schema={marketAnalysisSchema}
    >
      <FormField
        name="analysis"
        render={({ field }) => (
          <FormItem>
            <FormLabel>시장 분석</FormLabel>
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
