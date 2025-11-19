'use client';

import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useWizardStore } from '@/lib/store';
import { templates, type TemplateId } from '@/lib/questions';
import { ArrowRight, Briefcase, Building, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ICONS = {
  'pre-startup': <Briefcase className="h-8 w-8 text-primary" />,
  'early-startup': <Building className="h-8 w-8 text-primary" />,
  loan: <FileText className="h-8 w-8 text-primary" />,
};

export default function NewProjectPage() {
  const router = useRouter();
  const setTemplate = useWizardStore((state) => state.setTemplate);

  const handleSelectTemplate = (templateId: TemplateId) => {
    setTemplate(templateId);
    router.push('/wizard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-foreground font-headline">BizPlanAI</h1>
          <p className="text-muted-foreground mt-2">AI와 함께 성공적인 사업 계획을 세워보세요.</p>
        </div>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>새 프로젝트 만들기</CardTitle>
            <CardDescription>시작할 사업계획서 템플릿을 선택해주세요.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-3">
            {templates.map((template) => (
              <Card
                key={template.id}
                className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
                onClick={() => handleSelectTemplate(template.id)}
              >
                <CardHeader className="flex flex-col items-center text-center">
                  {ICONS[template.id]}
                  <CardTitle className="mt-4">{template.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                  <Button variant="ghost" className="mt-4 w-full">
                    선택하기 <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
