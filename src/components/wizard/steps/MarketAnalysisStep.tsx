'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { stepQuestions } from '@/lib/questions';

export default function MarketAnalysisStep() {
  const { placeholder } = stepQuestions.marketAnalysis;

  return (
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
  );
}
