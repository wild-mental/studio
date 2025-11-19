'use client';

import { useState } from 'react';
import { useWizardStore } from '@/lib/store';
import { generateDraft } from '@/ai/flows/ai-draft-generation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Loader, Wand2 } from 'lucide-react';
import { AiDraftViewer } from '../AiDraftViewer';
import { useToast } from '@/hooks/use-toast';

export default function AiDraftStep() {
  const [isLoading, setIsLoading] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const getSummary = useWizardStore((state) => state.getSummary);
  const { toast } = useToast();

  const handleGenerateDraft = async () => {
    setIsLoading(true);
    try {
      // Simulate 3 second loading time as per request
      await new Promise(resolve => setTimeout(resolve, 3000));
      const summary = getSummary();
      const result = await generateDraft(summary);
      setDraft(result.draft);
    } catch (error) {
      console.error('Failed to generate AI draft:', error);
      toast({
        variant: "destructive",
        title: "초안 생성 실패",
        description: "AI 초안을 생성하는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async (sectionContent: string) => {
    // This is a simulation as per the request
    toast({ title: 'AI 재작성 중...', description: '선택한 섹션을 다시 작성하고 있습니다.' });
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newContent = sectionContent.split('\n').sort(() => Math.random() - 0.5).join('\n');
    if(draft) {
      setDraft(draft.replace(sectionContent, newContent));
    }
    toast({ title: '재작성 완료', description: '섹션이 성공적으로 업데이트되었습니다.' });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI 초안 생성</CardTitle>
        <CardDescription>
          입력한 내용을 바탕으로 AI가 사업계획서 초안을 생성합니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <Loader className="w-12 h-12 animate-spin text-primary mb-4" />
            <p className="text-lg font-semibold">AI가 사업계획서를 작성 중입니다...</p>
            <p className="text-muted-foreground">잠시만 기다려주세요. 멋진 계획이 만들어지고 있습니다.</p>
          </div>
        ) : draft ? (
          <AiDraftViewer draft={draft} onRegenerate={handleRegenerate} />
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center bg-muted/50 rounded-lg p-8">
            <Bot className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold mb-2">사업계획서 초안을 생성할 준비가 되셨나요?</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              버튼을 클릭하면 지금까지 입력한 모든 내용을 바탕으로 AI가 체계적인 사업계획서를 작성합니다.
            </p>
            <Button size="lg" onClick={handleGenerateDraft}>
              <Wand2 className="mr-2 h-5 w-5" />
              AI 초안 생성하기
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
