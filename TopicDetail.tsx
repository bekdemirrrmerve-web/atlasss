import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getSubjectById, getTopicById } from '@/data/subjects';
import { questionBank } from '@/data/questionBank';
import { ChevronLeft, BookOpen, Star, FileText } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function TopicDetail() {
  const { subjectId, topicId } = useParams<{ subjectId: string; topicId: string }>();
  const navigate = useNavigate();
  const subject = getSubjectById(subjectId || '');
  const topic = getTopicById(subjectId || '', topicId || '');
  const [showSolution, setShowSolution] = useState<string | null>(null);

  if (!subject || !topic) {
    return (
      <div className="text-center py-20">
        <p className="text-lg text-slate-500">Konu bulunamadı.</p>
        <Button onClick={() => navigate('/dersler')} className="mt-4">Derslere Dön</Button>
      </div>
    );
  }

  const questions = questionBank.filter(q => q.topic === topic.name);
  const examples = topic.examples || [];

  const handleAddToPDF = (content: string, type: string) => {
    const existing = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    existing.push({ type, content, subject: subject.name, topic: topic.name, addedAt: new Date().toLocaleString('tr-TR') });
    localStorage.setItem('pdf-content', JSON.stringify(existing));
    toast.success(`${type} PDF içeriğine eklendi!`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Button variant="ghost" onClick={() => navigate(`/dersler/${subject.id}`)} className="text-slate-500">
        <ChevronLeft className="h-4 w-4 mr-1" /> {subject.name}
      </Button>

      <div className="flex items-center gap-3">
        <div className={`${subject.color} p-3 rounded-xl`}>
          <BookOpen className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{topic.name}</h1>
          <p className="text-sm text-slate-500">{subject.name}</p>
        </div>
        {topic.examFrequency === 'high' && (
          <Badge className="bg-red-100 text-red-600 hover:bg-red-100">
            <Star className="h-3 w-3 mr-1" /> Sık Sorulur
          </Badge>
        )}
      </div>

      <Tabs defaultValue="content" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="content">Konu Anlatımı</TabsTrigger>
          <TabsTrigger value="formulas">Formüller</TabsTrigger>
          <TabsTrigger value="examples">Örnek Sorular</TabsTrigger>
          <TabsTrigger value="questions">Soru Bankası</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-500" />
                Konu Anlatımı
              </CardTitle>
              <Button size="sm" variant="outline" onClick={() => handleAddToPDF(topic.content, 'Konu Anlatımı')}>
                <FileText className="h-4 w-4 mr-1" /> PDF e Ekle
              </Button>
            </CardHeader>
            <CardContent>
              <div className="prose prose-slate max-w-none whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                {topic.content}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="formulas" className="mt-4">
          <div className="space-y-3">
            {topic.formulas && topic.formulas.length > 0 ? (
              topic.formulas.map((formula) => (
                <Card key={formula.id} className="border-slate-200 border-l-4 border-l-emerald-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900">{formula.name}</h3>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 my-2 font-mono text-base text-slate-800">
                          {formula.formula}
                        </div>
                        <p className="text-sm text-slate-600">{formula.description}</p>
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 mt-2">
                          <p className="text-xs text-amber-800">
                            <strong>Örnek:</strong> {formula.example}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => handleAddToPDF(`${formula.name}\n${formula.formula}\n${formula.description}\nÖrnek: ${formula.example}`, 'Formül')}>
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-slate-500 py-8">Bu konuda formül bulunmamaktadır.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="examples" className="mt-4">
          <div className="space-y-3">
            {examples.length > 0 ? (
              examples.map((ex) => (
                <Card key={ex.id} className="border-slate-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant={ex.difficulty === 'easy' ? 'default' : ex.difficulty === 'medium' ? 'secondary' : 'destructive'}>
                        {ex.difficulty === 'easy' ? 'Kolay' : ex.difficulty === 'medium' ? 'Orta' : 'Zor'}
                      </Badge>
                      <Button size="sm" variant="outline" onClick={() => handleAddToPDF(`Soru: ${ex.question}\nÇözüm: ${ex.solution}\nİpucu: ${ex.hint}`, 'Örnek Soru')}>
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="font-medium text-slate-900 mb-3">{ex.question}</p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
                      <p className="text-xs text-blue-700"><strong>İpucu:</strong> {ex.hint}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-emerald-600"
                      onClick={() => setShowSolution(showSolution === ex.id ? null : ex.id)}
                    >
                      {showSolution === ex.id ? 'Çözümü Gizle' : 'Çözümü Göster'}
                    </Button>
                    {showSolution === ex.id && (
                      <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                        <p className="text-sm text-emerald-800">{ex.solution}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-slate-500 py-8">Bu konuda örnek soru bulunmamaktadır.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="questions" className="mt-4">
          <div className="space-y-3">
            {questions.length > 0 ? (
              questions.map((q, idx) => (
                <Card key={q.id} className="border-slate-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">Soru {idx + 1}</span>
                        <Badge variant={q.difficulty === 'easy' ? 'default' : q.difficulty === 'medium' ? 'secondary' : 'destructive'}>
                          {q.difficulty === 'easy' ? 'Kolay' : q.difficulty === 'medium' ? 'Orta' : 'Zor'}
                        </Badge>
                        <Badge variant="outline" className="text-xs">{q.examType}</Badge>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => handleAddToPDF(`Soru: ${q.question}\nCevap: ${q.answer}\nÇözüm: ${q.solution}`, 'Soru Bankası')}>
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="font-medium text-slate-900 mb-3">{q.question}</p>
                    {q.options && (
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {q.options.map((opt, i) => (
                          <div key={i} className={`p-2 rounded-lg text-sm border ${q.answer === opt[0] ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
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
                      {showSolution === q.id ? 'Çözümü Gizle' : 'Çözümü Göster'}
                    </Button>
                    {showSolution === q.id && (
                      <div className="mt-2 space-y-2">
                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                          <p className="text-sm text-emerald-800"><strong>Çözüm:</strong> {q.solution}</p>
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
              ))
            ) : (
              <p className="text-center text-slate-500 py-8">Bu konuda soru bulunmamaktadır.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
