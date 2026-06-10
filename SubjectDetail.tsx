import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getSubjectById } from '@/data/subjects';
import { questionBank } from '@/data/questionBank';
import { BookOpen, ChevronLeft, ChevronRight, Calculator, HelpCircle, Star } from 'lucide-react';

export default function SubjectDetail() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const subject = getSubjectById(subjectId || '');

  if (!subject) {
    return (
      <div className="text-center py-20">
        <p className="text-lg text-slate-500">Ders bulunamadı.</p>
        <Button onClick={() => navigate('/dersler')} className="mt-4">Derslere Dön</Button>
      </div>
    );
  }

  const questions = questionBank.filter(q => q.subject === subject.id);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Button variant="ghost" onClick={() => navigate('/dersler')} className="text-slate-500 hover:text-slate-900">
        <ChevronLeft className="h-4 w-4 mr-1" /> Derslere Dön
      </Button>

      <div className="flex items-center gap-4">
        <div className={`${subject.color} p-4 rounded-2xl shadow-sm`}>
          <BookOpen className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{subject.name}</h1>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {subject.examTypes.map(type => (
              <Badge key={type} variant="secondary" className="text-xs bg-slate-100">{type}</Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="border-slate-200">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-slate-900">{subject.topics.length}</p>
            <p className="text-xs text-slate-500">Konu</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-slate-900">{questions.length}</p>
            <p className="text-xs text-slate-500">Soru</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-slate-900">{subject.topics.filter(t => t.formulas?.length).reduce((a, t) => a + (t.formulas?.length || 0), 0)}</p>
            <p className="text-xs text-slate-500">Formül</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-blue-500" />
          Konular
        </h2>
        {subject.topics.map((topic) => (
          <Card
            key={topic.id}
            className="border-slate-200 cursor-pointer hover:shadow-md hover:border-slate-300 transition-all"
            onClick={() => navigate(`/dersler/${subject.id}/${topic.id}`)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-100 p-2 rounded-lg">
                    <BookOpen className="h-4 w-4 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{topic.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      {topic.examFrequency === 'high' && (
                        <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-red-100 text-red-600 rounded">
                          <Star className="h-2.5 w-2.5" /> Sık Sorulur
                        </span>
                      )}
                      {topic.formulas && topic.formulas.length > 0 && (
                        <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-emerald-100 text-emerald-600 rounded">
                          <Calculator className="h-2.5 w-2.5" /> {topic.formulas.length} Formül
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-600 rounded">
                        <HelpCircle className="h-2.5 w-2.5" /> {questionBank.filter(q => q.topic === topic.name).length} Soru
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-300" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
