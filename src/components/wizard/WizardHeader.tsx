'use client';

import React from 'react';
import { useWizardStore } from '@/lib/store';
import { wizardSteps, templates } from '@/lib/questions';
import { SidebarTrigger } from '../ui/sidebar';
import { AnimatePresence, motion } from 'framer-motion';

// This component is rendered in a child of useAutoSave, so it needs to be memoized or it will re-render
// on every keystroke, defeating the purpose of the auto-save status indicator.
const SaveStatusIndicator = React.memo(function SaveStatusIndicator({ status }: { status: string }) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <AnimatePresence mode="wait">
          <motion.div
            key={status}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
          >
            {status === 'saving' && '저장 중...'}
            {status === 'saved' && '저장됨'}
            {status === 'idle' && '변경사항 있음'}
            {status === 'error' && '저장 실패'}
          </motion.div>
        </AnimatePresence>
      </div>
    );
});


export default function WizardHeader() {
  const { currentStepIndex, templateId } = useWizardStore();
  const currentStep = wizardSteps[currentStepIndex];
  const template = templates.find(t => t.id === templateId);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div>
          <h1 className="text-xl font-semibold">{currentStep?.name}</h1>
          <p className="text-sm text-muted-foreground">{template?.name}</p>
        </div>
      </div>
      <div id="autosave-status-container">
        {/* The status indicator will be portaled here from step components */}
      </div>
    </header>
  );
}
