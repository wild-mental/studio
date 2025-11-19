'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { WizardStepWrapper } from '../WizardStepWrapper';
import { financialPlanSchema } from '@/lib/schemas';
import { useFinancialCalc } from '@/hooks/useFinancialCalc';
import { BepChart } from '@/components/charts/BepChart';
import { UnitEconomicsChart } from '@/components/charts/UnitEconomicsChart';
import { Textarea } from '@/components/ui/textarea';

export default function FinancialPlanStep() {
  const form = useFormContext();
  const { customers, price, cac, fixedCosts } = form.watch();

  const { bepUnits, ltvToCacRatio, bepChartData, unitEconomicsData } = useFinancialCalc(
    customers,
    price,
    cac,
    fixedCosts
  );

  return (
    <WizardStepWrapper
      stepId="financialPlan"
      title="재무 계획"
      description="핵심 재무 지표를 입력하고 시뮬레이션을 확인하세요."
      schema={financialPlanSchema}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormField
          control={form.control}
          name="customers"
          render={({ field }) => (
            <FormItem>
              <FormLabel>월 평균 고객 수 (명)</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>객단가 (원)</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="cac"
          render={({ field }) => (
            <FormItem>
              <FormLabel>고객획득비용 (CAC, 원)</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="fixedCosts"
          render={({ field }) => (
            <FormItem>
              <FormLabel>월 고정비 (원)</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <BepChart data={bepChartData} bepUnits={bepUnits} />
        <UnitEconomicsChart data={unitEconomicsData} ratio={ltvToCacRatio} />
      </div>

       <FormField
          control={form.control}
          name="plan"
          render={({ field }) => (
            <FormItem className="mt-8">
              <FormLabel>추가적인 재무 계획 설명 (선택)</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={5}
                  placeholder="예: 초기 3년간의 매출 성장률, 주요 비용 항목, 예상 자금 조달 계획 등을 자유롭게 기술해주세요."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
    </WizardStepWrapper>
  );
}
