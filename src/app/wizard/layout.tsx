import { SidebarProvider } from '@/components/ui/sidebar';
import WizardHeader from '@/components/wizard/WizardHeader';
import WizardSidebar from '@/components/wizard/WizardSidebar';

export default function WizardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <WizardSidebar />
      <main className="flex min-h-svh flex-1 flex-col bg-background/95">
        <WizardHeader />
        <div className="flex-1 p-4 md:p-6 lg:p-8">
            {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
