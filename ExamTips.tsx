import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { examTips } from '@/data/subjects';
import { Lightbulb, GraduationCap, Target, Clock, Brain, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';

export default function ExamTips() {
  const [selectedExam, setSelectedExam] = useState<string>('all');
  const [expandedTips, setExpandedTips] = useState<Set<string>>(new Set());

  const filtered = selectedExam === 'all'
    ? examTips
    : selectedExam === 'Tüm Sınavlar'
      ? examTips.filter(t => t.examType === 'Tüm Sınavlar')
      : examTips.filter(t => t.examType === selectedExam || t.examType === 'Tüm Sınavlar');

  const toggleExpand = (id: string) => {
    const next = new Set(expandedTips);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedTips(next);
  };

  const handleAddToPDF = (tip: typeof examTips[0]) => {
    const existing = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    existing.push({
      type: 'Sınav İpucu',
      content: `${tip.title}\nSınav: ${tip.examType}\nKategori: ${tip.category}\n\n${tip.content}\n\nStratejiler:\n${tip.strategies.map((s, i) => `${i + 1}. ${s}`).join('\n')}`,
      subject: tip.examType,
      topic: tip.category,
      addedAt: new Date().toLocaleString('tr-TR')
    });
    localStorage.setItem('pdf-content', JSON.stringify(existing));
    toast.success('Sınav ipucu PDF içeriğine eklendi!');
  };

  const examTypes = ['all', 'DGS', 'ALES', 'KPSS', 'Tüm Sınavlar'];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <Lightbulb className="h-7 w-7 text-amber-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sınav İpuçları ve Stratejileri</h1>
          <p className="text-sm text-slate-500">Uzman stratejileri ve sınav taktikleri</p>
        </div>
      </div>

      {/* Exam Type Filter */}
      <div className="flex flex-wrap gap-2">
        {examTypes.map(type => (
          <Button
            key={type}
            size="sm"
            variant={selectedExam === type ? 'default' : 'outline'}
            onClick={() => setSelectedExam(type)}
          >
            {type === 'all' ? 'Tümü' : type}
          </Button>
        ))}
      </div>

      {/* Tips */}
      <div className="space-y-4">
        {filtered.map((tip) => (
          <Card key={tip.id} className="border-slate-200 hover:shadow-md transition-all">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Target className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{tip.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{tip.examType}</Badge>
                      <Badge variant="secondary" className="text-xs">{tip.category}</Badge>
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => handleAddToPDF(tip)}>
                  <FileText className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-sm text-slate-700 mb-3">{tip.content}</p>

              <Button
                size="sm"
                variant="ghost"
                className="text-amber-600"
                onClick={() => toggleExpand(tip.id)}
              >
                {expandedTips.has(tip.id) ? (
                  <>Stratejileri Gizle <ChevronUp className="h-3 w-3 ml-1" /></>
                ) : (
                  <>Stratejileri Göster <ChevronDown className="h-3 w-3 ml-1" /></>
                )}
              </Button>

              {expandedTips.has(tip.id) && (
                <div className="mt-3 space-y-2">
                  {tip.strategies.map((strategy, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-50 rounded-lg p-3">
                      <div className="bg-amber-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-slate-700">{strategy}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Reference Card */}
      <Card className="border-slate-200 bg-slate-900 text-white">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Brain className="h-5 w-5 text-amber-400" />
            Genel Sınav Stratejileri
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-amber-400 mt-0.5" />
                <p className="text-sm text-slate-300">Her soru için ortalama 75-90 saniye ayırın</p>
              </div>
              <div className="flex items-start gap-2">
                <Target className="h-4 w-4 text-amber-400 mt-0.5" />
                <p className="text-sm text-slate-300">Kolay sorularla başlayın, zorları sona bırakın</p>
              </div>
              <div className="flex items-start gap-2">
                <GraduationCap className="h-4 w-4 text-amber-400 mt-0.5" />
                <p className="text-sm text-slate-300">Negatif puanlama yoksa tüm soruları cevaplayın</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Lightbulb className="h-4 w-4 text-amber-400 mt-0.5" />
                <p className="text-sm text-slate-300">Şıkları yerine koyma (deneme-yanılma) yöntemini kullanın</p>
              </div>
              <div className="flex items-start gap-2">
                <Brain className="h-4 w-4 text-amber-400 mt-0.5" />
                <p className="text-sm text-slate-300">Panik yapmayın, derin nefes alın</p>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-amber-400 mt-0.5" />
                <p className="text-sm text-slate-300">Son 15 dakikada cevap kartını kontrol edin</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
