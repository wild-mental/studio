export const pmfQuestions = [
    {
      id: 'q1',
      text: '우리 제품/서비스를 사용하지 못하게 되면, 어떤 기분일 것 같습니까?',
      options: [
        { value: '5', label: '매우 실망스러울 것이다' },
        { value: '3', label: '약간 실망스러울 것이다' },
        { value: '1', label: '실망하지 않을 것이다' },
      ],
      key: 'disappointment'
    },
    {
      id: 'q2',
      text: '우리 제품/서비스의 핵심적인 가치는 무엇이라고 생각하십니까?',
      options: [
        { value: '5', label: '매우 중요한 문제를 해결해준다' },
        { value: '3', label: '약간의 편의성을 더해준다' },
        { value: '1', label: '특별한 가치를 느끼지 못한다' },
      ],
      key: 'coreValue'
    },
    {
      id: 'q3',
      text: '우리 제품/서비스를 다른 사람에게 추천할 가능성은 얼마나 됩니까?',
      options: [
        { value: '5', label: '매우 높다' },
        { value: '3', label: '보통이다' },
        { value: '1', label: '낮다' },
      ],
      key: 'nps'
    },
    {
      id: 'q4',
      text: '우리 제품/서비스의 가격은 어떻다고 생각하십니까?',
      options: [
        { value: '5', label: '가치에 비해 매우 저렴하다' },
        { value: '3', label: '적절하다' },
        { value: '1', label: '가치에 비해 비싸다' },
      ],
      key: 'pricePerception'
    },
    {
      id: 'q5',
      text: '우리 제품/서비스의 경쟁 대안은 무엇이라고 생각하십니까?',
      options: [
        { value: '5', label: '마땅한 대안이 없다' },
        { value: '3', label: '몇몇 대안이 있지만 우리 제품이 낫다' },
        { value: '1', label: '더 좋은 대안이 많다' },
      ],
      key: 'alternatives'
    },
  ];
  
  export const pmfReport = {
    risks: {
      low: [
        { title: '수익 모델 검증', description: '현재 LTV/CAC 비율이 낮습니다. 객단가를 높이거나 고객 획득 비용을 절감할 방안을 모색해야 합니다.' },
        { title: '시장 확장 전략', description: '초기 시장 진입 후, 다음 단계로 확장할 구체적인 전략이 부족해 보입니다.' },
      ],
      medium: [
        { title: '핵심 고객 이탈', description: '제품의 핵심 가치가 명확하지 않을 경우, 초기 고객이 이탈할 위험이 있습니다.' },
        { title: '경쟁 심화', description: '경쟁사 대비 차별점이 약화될 경우, 시장 점유율 확보에 어려움을 겪을 수 있습니다.' },
      ],
      high: [
        { title: '제품 필요성 부족', description: '고객이 제품의 부재를 크게 아쉬워하지 않는다면, 시장의 근본적인 니즈를 충족시키지 못하고 있을 수 있습니다.' },
        { title: '바이럴 계수 부족', description: '고객 추천 의향이 낮아, 유기적인 성장에 한계가 있을 수 있습니다. 제품 만족도를 높이는 데 집중해야 합니다.' },
      ]
    },
    suggestions: {
      low: [
        { title: '가격 정책 재검토', description: '다양한 가격 모델(구독, 종량제 등)을 테스트하여 최적의 수익 모델을 찾아보세요.' },
        { title: '채널 효율 분석', description: '마케팅 채널별 CAC를 분석하여 가장 효율적인 채널에 예산을 집중하세요.' },
      ],
      medium: [
        { title: '고객 인터뷰 심화', description: '충성 고객과 이탈 고객을 심층 인터뷰하여 제품의 핵심 가치와 개선점을 명확히 파악하세요.' },
        { title: '차별화 요소 강화', description: '경쟁 분석을 통해 우리만의 독점적인 기술, 브랜드, 네트워크 효과 등을 구축하는 데 집중하세요.' },
      ],
      high: [
        { title: '문제-솔루션 검증', description: '고객의 진짜 "문제"가 무엇인지 다시 정의하고, 우리 제품이 그 문제를 해결하는 최적의 "솔루션"인지 원점에서 재검증하세요.' },
        { title: '제품 핵심 기능 강화', description: '고객이 가장 만족하는 핵심 기능에 리소스를 집중하고, 부가 기능은 과감히 제거하거나 단순화하는 것을 고려해보세요.' },
      ]
    }
  }
  