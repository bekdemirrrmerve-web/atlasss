import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { subjects } from '@/data/subjects';
import { questionBank } from '@/data/questionBank';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';

export default function Subjects() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <GraduationCap className="h-7 w-7 text-amber-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tüm Dersler</h1>
          <p className="text-sm text-slate-500">{subjects.length} ders, {subjects.reduce((a,s) => a+s.topics.length, 0)} konu</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map((subject) => {
          const questionCount = questionBank.filter(q => q.subject === subject.id).length;
          return (
            <Card
              key={subject.id}
              className="border-slate-200 cursor-pointer hover:shadow-lg hover:border-slate-300 transition-all group"
              onClick={() => navigate(`/dersler/${subject.id}`)}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`${subject.color} p-3 rounded-xl shadow-sm`}>
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                        {subject.name}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        {subject.topics.length} konu • {questionCount} soru
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {subject.examTypes.map(type => (
                          <Badge key={type} variant="secondary" className="text-[10px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200">
                            {type}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-3 space-y-1">
                        {subject.topics.slice(0, 4).map(topic => (
                          <div key={topic.id} className="flex items-center gap-2 text-xs text-slate-600">
                            <ChevronRight className="h-3 w-3 text-slate-400" />
                            {topic.name}
                            {topic.examFrequency === 'high' && (
                              <span className="text-[9px] px-1 py-0.5 bg-red-100 text-red-600 rounded">Sık</span>
                            )}
                          </div>
                        ))}
                        {subject.topics.length > 4 && (
                          <p className="text-xs text-slate-400 pl-5">+{subject.topics.length - 4} konu daha</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-amber-500 transition-colors" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
