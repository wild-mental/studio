'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { useWizardStore } from '@/lib/store';
import { wizardSteps } from '@/lib/questions';
import { Button } from '../ui/button';
import { Bot, Home } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function WizardSidebar() {
  const { currentStepIndex, setCurrentStepIndex, reset } = useWizardStore();
  const router = useRouter();

  const handleReset = () => {
    reset();
    router.push('/');
  }

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border/20 bg-card text-card-foreground"
    >
      <SidebarHeader className="p-4">
        <a href="/" className="flex items-center gap-2 text-sidebar-foreground/90">
          <Bot className="w-8 h-8 text-primary" />
          <span className="font-bold text-lg group-data-[collapsible=icon]:hidden">BizPlanAI</span>
        </a>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {wizardSteps.map((step, index) => (
            <SidebarMenuItem key={step.id}>
              <SidebarMenuButton
                onClick={() => setCurrentStepIndex(index)}
                isActive={currentStepIndex === index}
                tooltip={{ children: step.name, side: 'right' }}
              >
                <step.Icon className="h-5 w-5" />
                <span>{step.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground/90" onClick={handleReset}>
          <Home className="h-5 w-5" />
          <span className="group-data-[collapsible=icon]:hidden">
            처음으로
          </span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
