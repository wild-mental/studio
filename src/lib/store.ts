import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AllFormData, TemplateId, StepId } from './types';

interface WizardState {
  templateId: TemplateId | null;
  currentStepIndex: number;
  formData: AllFormData;
  setTemplate: (templateId: TemplateId) => void;
  setCurrentStepIndex: (index: number) => void;
  updateFormData: <T extends StepId>(stepId: T, data: Partial<AllFormData[T extends keyof AllFormData ? T : never]>) => void;
  getSummary: () => {
    itemOverview: string,
    marketAnalysis: string,
    realizationPlan: string,
    financialPlan: string,
    pmfDiagnosis: string,
  };
  reset: () => void;
}

const initialState: Pick<WizardState, 'templateId' | 'currentStepIndex' | 'formData'> = {
  templateId: null,
  currentStepIndex: 0,
  formData: {
    itemOverview: { overview: '' },
    marketAnalysis: { analysis: '' },
    realizationPlan: { plan: '' },
    financialPlan: {
      customers: 1000,
      price: 50,
      cac: 10,
      fixedCosts: 20000,
      plan: '',
    },
    pmfDiagnosis: {
      survey: {},
      diagnosis: '',
    },
  },
};

export const useWizardStore = create<WizardState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setTemplate: (templateId) => set({ templateId, currentStepIndex: 0 }),
      setCurrentStepIndex: (index) => set({ currentStepIndex: index }),
      updateFormData: (stepId, data) => {
        if (stepId === 'draft') return;
        set((state) => ({
          formData: {
            ...state.formData,
            [stepId]: { ...state.formData[stepId as keyof AllFormData], ...data },
          },
        }));
      },
      getSummary: () => {
        const { formData } = get();
        const { customers, price, cac, fixedCosts } = formData.financialPlan;
        
        const financialSummary = `
- 고객 수: ${customers}명
- 객단가: ${price}원
- 고객획득비용 (CAC): ${cac}원
- 고정비: ${fixedCosts}원
${formData.financialPlan.plan || ''}
        `.trim();
        
        const pmfScore = Object.values(formData.pmfDiagnosis.survey || {}).reduce((acc, val) => acc + parseInt(val, 10), 0) / (Object.keys(formData.pmfDiagnosis.survey || {}).length || 1);
        const pmfSummary = `
- PMF 진단 점수: ${pmfScore.toFixed(1)}/5
${formData.pmfDiagnosis.diagnosis || ''}
        `.trim();

        return {
          itemOverview: formData.itemOverview.overview,
          marketAnalysis: formData.marketAnalysis.analysis,
          realizationPlan: formData.realizationPlan.plan,
          financialPlan: financialSummary,
          pmfDiagnosis: pmfSummary,
        }
      },
      reset: () => set(initialState),
    }),
    {
      name: 'bizplan-ai-wizard-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
