'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '../ui/button';
import { Download, FileText, RefreshCw } from 'lucide-react';
import { Card } from '../ui/card';

interface AiDraftViewerProps {
  draft: string;
  onRegenerate: (sectionContent: string) => void;
}

export function AiDraftViewer({ draft, onRegenerate }: AiDraftViewerProps) {

  const handleExport = (format: string) => {
    window.alert(`${format} 다운로드 준비 완료`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => handleExport('PDF')}>
          <FileText className="mr-2 h-4 w-4" />
          PDF 내보내기
        </Button>
        <Button variant="outline" onClick={() => handleExport('HWP')}>
          <Download className="mr-2 h-4 w-4" />
          HWP 내보내기
        </Button>
      </div>

      <Card className="p-6 prose dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ node, ...props }) => (
              <div className="flex items-center justify-between">
                <h1 {...props} />
              </div>
            ),
            h2: ({ node, ...props }) => (
                <div className="flex items-center justify-between">
                  <h2 {...props} />
                </div>
            ),
            p: ({ node, ...props }) => {
                const sectionText = node.children.map(c => 'value' in c ? c.value : '').join('');
                return(
                    <div className="relative group">
                        <p {...props} />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -top-2 -right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => onRegenerate(sectionText)}
                        >
                            <RefreshCw className="h-4 w-4" />
                            <span className="sr-only">AI 다시 쓰기</span>
                        </Button>
                    </div>
                )
            },
          }}
        >
          {draft}
        </ReactMarkdown>
      </Card>
    </div>
  );
}
