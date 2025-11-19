import { z } from 'zod';

export const itemOverviewSchema = z.object({
  overview: z.string().min(10, { message: '10자 이상 입력해주세요.' }),
});

export const marketAnalysisSchema = z.object({
  analysis: z.string().min(10, { message: '10자 이상 입력해주세요.' }),
});

export const realizationPlanSchema = z.object({
  plan: z.string().min(10, { message: '10자 이상 입력해주세요.' }),
});

export const financialPlanSchema = z.object({
  customers: z.coerce.number().min(1, '1 이상의 값을 입력하세요.'),
  price: z.coerce.number().min(0, '0 이상의 값을 입력하세요.'),
  cac: z.coerce.number().min(0, '0 이상의 값을 입력하세요.'),
  fixedCosts: z.coerce.number().min(0, '0 이상의 값을 입력하세요.'),
  plan: z.string().optional(),
});

export const pmfDiagnosisSchema = z.object({
  survey: z.record(z.string()).optional(),
  diagnosis: z.string().optional(),
});
