import type { z } from 'zod';
import type { financialPlanSchema, itemOverviewSchema, marketAnalysisSchema, pmfDiagnosisSchema, realizationPlanSchema } from './schemas';

export type TemplateId = 'pre-startup' | 'early-startup' | 'loan';

export type WizardStep = {
  id: string;
  name: string;
  Icon: React.ElementType;
};

export type ItemOverviewData = z.infer<typeof itemOverviewSchema>;
export type MarketAnalysisData = z.infer<typeof marketAnalysisSchema>;
export type RealizationPlanData = z.infer<typeof realizationPlanSchema>;
export type FinancialPlanData = z.infer<typeof financialPlanSchema>;
export type PmfDiagnosisData = z.infer<typeof pmfDiagnosisSchema>;


export type AllFormData = {
  itemOverview: ItemOverviewData;
  marketAnalysis: MarketAnalysisData;
  realizationPlan: RealizationPlanData;
  financialPlan: FinancialPlanData;
  pmfDiagnosis: PmfDiagnosisData;
};

export type StepId = keyof AllFormData | 'draft';
