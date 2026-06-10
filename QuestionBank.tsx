import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { questionBank } from '@/data/questionBank';
import { subjects } from '@/data/subjects';
import { HelpCircle, Filter, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';

export default function QuestionBank() {
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [examFilter, setExamFilter] = useState<string>('all');
  const [showSolution, setShowSolution] = useState<string | null>(null);
  useState(true); // placeholder for future use

  const filtered = questionBank.filter(q => {
    if (subjectFilter !== 'all' && q.subject !== subjectFilter) return false;
    if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
    if (examFilter !== 'all' && q.examType !== examFilter) return false;
    return true;
  });

  const handleAddToPDF = (q: typeof questionBank[0]) => {
    const existing = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    existing.push({
      type: 'Soru',
      content: `Soru: ${q.question}\nCevap: ${q.answer}\nÇözüm: ${q.solution}${q.formulaHint ? `\nFormül İpucu: ${q.formulaHint}` : ''}`,
      subject: q.subject,
      topic: q.topic,
      addedAt: new Date().toLocaleString('tr-TR')
    });
    localStorage.setItem('pdf-content', JSON.stringify(existing));
    toast.success('Soru PDF içeriğine eklendi!');
  };

  const addAllToPDF = () => {
    const existing = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    filtered.forEach(q => {
      existing.push({
        type: 'Soru',
        content: `Soru: ${q.question}\nCevap: ${q.answer}\nÇözüm: ${q.solution}${q.formulaHint ? `\nFormül İpucu: ${q.formulaHint}` : ''}`,
        subject: q.subject,
        topic: q.topic,
        addedAt: new Date().toLocaleString('tr-TR')
      });
    });
    localStorage.setItem('pdf-content', JSON.stringify(existing));
    toast.success(`${filtered.length} soru PDF içeriğine eklendi!`);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <HelpCircle className="h-7 w-7 text-violet-500" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Soru Bankası</h1>
            <p className="text-sm text-slate-500">{questionBank.length}+ soru ve detaylı çözüm</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={addAllToPDF}>
          <FileText className="h-4 w-4 mr-1" /> Tümünü PDF e Ekle
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-slate-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Filtreler</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Ders seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Dersler</SelectItem>
                {subjects.map(s => (
                  <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Zorluk seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Zorluklar</SelectItem>
                <SelectItem value="easy">Kolay</SelectItem>
                <SelectItem value="medium">Orta</SelectItem>
                <SelectItem value="hard">Zor</SelectItem>
              </SelectContent>
            </Select>

            <Select value={examFilter} onValueChange={setExamFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Sınav seçin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Sınavlar</SelectItem>
                <SelectItem value="DGS">DGS</SelectItem>
                <SelectItem value="ALES">ALES</SelectItem>
                <SelectItem value="KPSS">KPSS</SelectItem>
                <SelectItem value="YKS">YKS</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="text-xs text-slate-500 mt-3">{filtered.length} soru listeleniyor</p>
        </CardContent>
      </Card>

      {/* Questions */}
      <div className="space-y-3">
        {filtered.map((q, idx) => (
          <Card key={q.id} className="border-slate-200 hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-500">#{idx + 1}</span>
                  <Badge variant="outline" className="text-xs capitalize">{q.subject}</Badge>
                  <Badge variant="secondary" className="text-xs">{q.topic}</Badge>
                  <Badge
                    variant={q.difficulty === 'easy' ? 'default' : q.difficulty === 'medium' ? 'secondary' : 'destructive'}
                    className="text-xs"
                  >
                    {q.difficulty === 'easy' ? 'Kolay' : q.difficulty === 'medium' ? 'Orta' : 'Zor'}
                  </Badge>
                  <Badge variant="outline" className="text-xs">{q.examType}</Badge>
                </div>
                <Button size="sm" variant="outline" onClick={() => handleAddToPDF(q)}>
                  <FileText className="h-4 w-4" />
                </Button>
              </div>

              <p className="font-medium text-slate-900 mb-3">{q.question}</p>

              {q.options && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                  {q.options.map((opt, i) => (
                    <div
                      key={i}
                      className={`p-2 rounded-lg text-sm border ${q.answer === opt[0] && showSolution === q.id ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}
                    >
                      <span className="font-bold">{opt[0]})</span> {opt.slice(2)}
                    </div>
                  ))}
                </div>
              )}

              <Button
                size="sm"
                variant="ghost"
                className="text-emerald-600"
                onClick={() => setShowSolution(showSolution === q.id ? null : q.id)}
              >
                {showSolution === q.id ? (
                  <>Çözümü Gizle <ChevronUp className="h-3 w-3 ml-1" /></>
                ) : (
                  <>Çözümü Göster <ChevronDown className="h-3 w-3 ml-1" /></>
                )}
              </Button>

              {showSolution === q.id && (
                <div className="mt-3 space-y-2">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <p className="text-sm text-emerald-800"><strong>Doğru Cevap:</strong> {q.answer}</p>
                    <p className="text-sm text-emerald-800 mt-1"><strong>Çözüm:</strong> {q.solution}</p>
                  </div>
                  {q.formulaHint && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <p className="text-xs text-amber-700"><strong>Formül Hatırlatması:</strong> {q.formulaHint}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <HelpCircle className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">Seçili filtrelere uygun soru bulunamadı.</p>
        </div>
      )}
    </div>
  );
}
