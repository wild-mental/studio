import type { TemplateId, WizardStep } from './types';
import { FileText, Lightbulb, TrendingUp, Wrench, CircleDollarSign, FlaskConical, Bot } from 'lucide-react';

export const templates: {
  id: TemplateId;
  name: string;
  description: string;
}[] = [
  {
    id: 'pre-startup',
    name: '예비창업패키지',
    description: '아이디어 단계의 창업자를 위한 기본 사업계획서입니다.',
  },
  {
    id: 'early-startup',
    name: '초기창업패키지',
    description: '초기 고객이 있는 창업자를 위한 사업계획서입니다.',
  },
  {
    id: 'loan',
    name: '은행용 대출',
    description: '은행 대출 심사를 위한 재무 중심의 사업계획서입니다.',
  },
];

export const wizardSteps: WizardStep[] = [
  { id: 'itemOverview', name: '아이템 개요', Icon: Lightbulb },
  { id: 'marketAnalysis', name: '시장 분석', Icon: TrendingUp },
  { id: 'realizationPlan', name: '실현 방안', Icon: Wrench },
  { id: 'financialPlan', name: '재무 계획', Icon: CircleDollarSign },
  { id: 'pmfDiagnosis', name: 'PMF 진단', Icon: FlaskConical },
  { id: 'draft', name: 'AI 초안 생성', Icon: Bot },
];

export const stepQuestions: Record<string, { title: string; description: string; placeholder: string }> = {
    itemOverview: {
        title: '아이템 개요',
        description: '사업의 핵심 아이템(제품 또는 서비스)에 대해 구체적으로 설명해주세요.',
        placeholder: '예: 저희는 AI 기반의 개인 맞춤형 학습 플랜을 제공하는 모바일 앱입니다. 사용자의 학습 습관과 성취도를 분석하여 최적의 학습 경로를 추천합니다...',
    },
    marketAnalysis: {
        title: '시장 분석',
        description: '타겟 시장의 규모, 성장성, 경쟁 환경, 그리고 고객 특성에 대해 분석해주세요.',
        placeholder: '예: 국내 온라인 교육 시장은 연평균 15% 성장하고 있으며, 약 5조원 규모입니다. 주요 경쟁사는 A, B, C가 있지만, 저희는 개인화 기능에서 차별점을 가집니다...',
    },
    realizationPlan: {
        title: '실현 방안',
        description: '제품 개발, 마케팅, 판매 전략 등 사업을 구체적으로 어떻게 실현할지에 대한 계획을 작성해주세요.',
        placeholder: '예: MVP 개발은 3개월 내 완료 예정이며, 초기 고객 확보를 위해 콘텐츠 마케팅과 SNS 광고를 병행할 계획입니다. 주요 기술 스택은 React Native와 Python/Django 입니다...',
    },
};
