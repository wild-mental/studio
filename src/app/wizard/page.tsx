'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWizardStore } from '@/lib/store';
import { wizardSteps } from '@/lib/questions';
import ItemOverviewStep from '@/components/wizard/steps/ItemOverviewStep';
import MarketAnalysisStep from '@/components/wizard/steps/MarketAnalysisStep';
import RealizationPlanStep from '@/components/wizard/steps/RealizationPlanStep';
import FinancialPlanStep from '@/components/wizard/steps/FinancialPlanStep';
import PmfDiagnosisStep from '@/components/wizard/steps/PmfDiagnosisStep';
import AiDraftStep from '@/components/wizard/steps/AiDraftStep';
import { WizardStepWrapper } from '@/components/wizard/WizardStepWrapper';
import { itemOverviewSchema, marketAnalysisSchema, realizationPlanSchema, financialPlanSchema, pmfDiagnosisSchema } from '@/lib/schemas';
import { stepQuestions } from '@/lib/questions';


const stepComponents = [
  { 
    id: 'itemOverview',
    component: <ItemOverviewStep />, 
    schema: itemOverviewSchema, 
    title: stepQuestions.itemOverview.title,
    description: stepQuestions.itemOverview.description,
  },
  { 
    id: 'marketAnalysis',
    component: <MarketAnalysisStep />, 
    schema: marketAnalysisSchema,
    title: stepQuestions.marketAnalysis.title,
    description: stepQuestions.marketAnalysis.description,
  },
  { 
    id: 'realizationPlan',
    component: <RealizationPlanStep />, 
    schema: realizationPlanSchema,
    title: stepQuestions.realizationPlan.title,
    description: stepQuestions.realizationPlan.description,
  },
  { 
    id: 'financialPlan',
    component: <FinancialPlanStep />, 
    schema: financialPlanSchema,
    title: '재무 계획',
    description: '핵심 재무 지표를 입력하고 시뮬레이션을 확인하세요.',
  },
  { 
    id: 'pmfDiagnosis',
    component: <PmfDiagnosisStep />, 
    schema: pmfDiagnosisSchema,
    title: 'PMF(Product-Market Fit) 진단',
    description: '몇 가지 질문에 답하여 제품-시장 적합성을 진단해보세요.',
  },
  { 
    id: 'draft',
    component: <AiDraftStep />,
  }
];


export default function WizardPage() {
  const { currentStepIndex, templateId } = useWizardStore();
  const router = useRouter();

  useEffect(() => {
    if (!templateId) {
      router.replace('/');
    }
  }, [templateId, router]);
  
  const currentStep = stepComponents[currentStepIndex];

  if (!templateId) {
    return null; // or a loading spinner
  }

  if (currentStep.id === 'draft') {
    return <AiDraftStep />;
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
        <WizardStepWrapper
          stepId={currentStep.id as any}
          schema={currentStep.schema!}
          title={currentStep.title!}
          description={currentStep.description!}
        >
          {currentStep.component}
        </WizardStepWrapper>
    </div>
  );
}
