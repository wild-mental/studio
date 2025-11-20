'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { stepQuestions } from '@/lib/questions';

export default function ItemOverviewStep() {
  const { placeholder } = stepQuestions.itemOverview;

  return (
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
  );
}
