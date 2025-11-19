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
import { Card, CardContent } from '@/components/ui/card';

export default function WizardPage() {
  const { currentStepIndex, templateId } = useWizardStore();
  const router = useRouter();

  useEffect(() => {
    if (!templateId) {
      router.replace('/');
    }
  }, [templateId, router]);

  const renderStep = () => {
    switch (currentStepIndex) {
      case 0:
        return <ItemOverviewStep />;
      case 1:
        return <MarketAnalysisStep />;
      case 2:
        return <RealizationPlanStep />;
      case 3:
        return <FinancialPlanStep />;
      case 4:
        return <PmfDiagnosisStep />;
      case 5:
        return <AiDraftStep />;
      default:
        return <ItemOverviewStep />;
    }
  };

  if (!templateId) {
    return null; // or a loading spinner
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
        {renderStep()}
    </div>
  );
}
