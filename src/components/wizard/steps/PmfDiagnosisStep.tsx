'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { WizardStepWrapper } from '../WizardStepWrapper';
import { pmfDiagnosisSchema } from '@/lib/schemas';
import { pmfQuestions, pmfReport } from '@/lib/pmf-questions';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PmfScoreGauge } from '@/components/charts/PmfScoreGauge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Lightbulb } from 'lucide-react';

export default function PmfDiagnosisStep() {
  const [showReport, setShowReport] = useState(false);
  const form = useFormContext();
  const surveyAnswers = form.watch('survey') || {};
  const questionCount = pmfQuestions.length;
  const answeredCount = Object.keys(surveyAnswers).length;

  const calculateScore = () => {
    if (answeredCount < questionCount) return 0;
    const totalValue = Object.values(surveyAnswers).reduce((sum, value) => sum + parseInt(value as string, 10), 0);
    const maxScore = questionCount * 5;
    return Math.round((totalValue / maxScore) * 100);
  };
  
  const score = calculateScore();

  const getReportItems = (category: 'risks' | 'suggestions') => {
    if(score < 40) return pmfReport[category].high;
    if(score < 70) return pmfReport[category].medium;
    return pmfReport[category].low;
  }
  
  const keyRisks = getReportItems('risks');
  const suggestions = getReportItems('suggestions');


  if (showReport) {
    return (
        <WizardStepWrapper
            stepId="pmfDiagnosis"
            title="PMF 진단 리포트"
            description="설문 결과를 바탕으로 한 PMF 진단 리포트입니다."
            schema={pmfDiagnosisSchema}
        >
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <PmfScoreGauge score={score} />
                    </div>
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardHeader className="flex-row items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-destructive" />
                                <CardTitle>핵심 리스크</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {keyRisks.map(item => (
                                    <div key={item.title}>
                                        <h4 className="font-semibold">{item.title}</h4>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex-row items-center gap-2">
                                <Lightbulb className="w-5 h-5 text-primary" />
                                <CardTitle>개선 제언</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {suggestions.map(item => (
                                     <div key={item.title}>
                                        <h4 className="font-semibold">{item.title}</h4>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
                <div className="text-center">
                    <Button variant="outline" onClick={() => setShowReport(false)}>설문으로 돌아가기</Button>
                </div>
            </div>
      </WizardStepWrapper>
    );
  }

  return (
    <WizardStepWrapper
      stepId="pmfDiagnosis"
      title="PMF(Product-Market Fit) 진단"
      description="몇 가지 질문에 답하여 제품-시장 적합성을 진단해보세요."
      schema={pmfDiagnosisSchema}
    >
      <div className="space-y-8">
        {pmfQuestions.map((question, index) => (
          <FormField
            key={question.id}
            control={form.control}
            name={`survey.${question.key}`}
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>{index + 1}. {question.text}</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    {question.options.map((option) => (
                      <FormItem key={option.value} className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value={option.value} />
                        </FormControl>
                        <FormLabel className="font-normal">{option.label}</FormLabel>
                      </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <div className="flex justify-center pt-4">
            <Button onClick={() => setShowReport(true)} disabled={answeredCount < questionCount}>
                진단 리포트 보기 ({answeredCount}/{questionCount})
            </Button>
        </div>
      </div>
    </WizardStepWrapper>
  );
}
