import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  Calculator,
  HelpCircle,
  Brain,
  Lightbulb,
  CalendarCheck,
  Printer,
  GraduationCap,
  TrendingUp,
  Clock,
  Target,
  Zap,
} from 'lucide-react';
import { subjects } from '@/data/subjects';
import { questionBank } from '@/data/questionBank';
import type { StudyTask } from '@/types';

interface DashboardProps {
  studyPlan: StudyTask[];
}

export default function Dashboard({ studyPlan }: DashboardProps) {
  const navigate = useNavigate();

  const totalSubjects = subjects.length;
  const totalTopics = subjects.reduce((acc, s) => acc + s.topics.length, 0);
  const totalQuestions = questionBank.length;
  const completedTasks = studyPlan.filter(t => t.completed).length;
  const totalTasks = studyPlan.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const quickLinks = [
    { title: 'Tüm Dersler', desc: `${totalSubjects} ders, ${totalTopics} konu`, icon: BookOpen, path: '/dersler', color: 'bg-blue-500' },
    { title: 'Formüller', desc: 'Tüm formüllere hızlı erişim', icon: Calculator, path: '/formuller', color: 'bg-emerald-500' },
    { title: 'Soru Bankası', desc: `${totalQuestions}+ soru ve çözüm`, icon: HelpCircle, path: '/soru-bankasi', color: 'bg-violet-500' },
    { title: 'Sınav İpuçları', desc: 'Stratejiler ve taktikler', icon: Lightbulb, path: '/sinav-ipuclari', color: 'bg-amber-500' },
    { title: 'Ezberleme Teknikleri', desc: 'Beyin dostu öğrenme', icon: Brain, path: '/ezberleme-teknikleri', color: 'bg-rose-500' },
    { title: 'Çalışma Planı', desc: 'Kişisel program oluştur', icon: CalendarCheck, path: '/calisma-plani', color: 'bg-cyan-500' },
    { title: 'Soru Çözücü', desc: 'Akıllı soru asistanı', icon: Zap, path: '/soru-cozucu', color: 'bg-orange-500' },
    { title: 'PDF Oluşturucu', desc: 'Notlarını PDF olarak al', icon: Printer, path: '/pdf-olusturucu', color: 'bg-indigo-500' },
  ];

  const examTypes = [
    { name: 'DGS', desc: 'Dikey Geçiş Sınavı', count: questionBank.filter(q => q.examType === 'DGS').length, color: 'text-blue-600 bg-blue-50' },
    { name: 'ALES', desc: 'Akademik Personel Sınavı', count: questionBank.filter(q => q.examType === 'ALES').length, color: 'text-purple-600 bg-purple-50' },
    { name: 'KPSS', desc: 'Kamu Personeli Seçme', count: questionBank.filter(q => q.examType === 'KPSS').length, color: 'text-emerald-600 bg-emerald-50' },
    { name: 'YKS', desc: 'Yükseköğretim Kurumları', count: questionBank.filter(q => q.examType === 'YKS').length, color: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-6 md:p-10">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <GraduationCap className="h-8 w-8 text-amber-400" />
            <h1 className="text-2xl md:text-3xl font-bold">Sınav Akademi</h1>
          </div>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl">
            DGS, ALES, KPSS ve YKS sınavlarına kapsamlı hazırlık platformu. 
            Tüm dersler, formüller, binlerce soru ve ezberleme teknikleri tek yerde.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Button onClick={() => navigate('/soru-bankasi')} className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
              <HelpCircle className="h-4 w-4 mr-2" />
              Soru Çözmeye Başla
            </Button>
            <Button onClick={() => navigate('/dersler')} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
              <BookOpen className="h-4 w-4 mr-2" />
              Dersleri Keşfet
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-slate-900">{totalSubjects}</p>
                <p className="text-xs text-slate-500">Ders</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-2xl font-bold text-slate-900">{totalTopics}</p>
                <p className="text-xs text-slate-500">Konu</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-violet-500" />
              <div>
                <p className="text-2xl font-bold text-slate-900">{totalQuestions}+</p>
                <p className="text-xs text-slate-500">Soru</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-500" />
              <div>
                <p className="text-2xl font-bold text-slate-900">{Math.round(progress)}%</p>
                <p className="text-xs text-slate-500">Plan Tamamlama</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Bar */}
      {totalTasks > 0 && (
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-700">Çalışma Planı İlerlemesi</span>
              </div>
              <span className="text-sm text-slate-500">{completedTasks}/{totalTasks} tamamlandı</span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>
      )}

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Zap className="h-5 w-5 text-amber-500" />
          Hızlı Erişim
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickLinks.map((link) => (
            <Card
              key={link.path}
              className="border-slate-200 cursor-pointer hover:shadow-md hover:border-slate-300 transition-all"
              onClick={() => navigate(link.path)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`${link.color} p-2 rounded-lg`}>
                    <link.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">{link.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{link.desc}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Exam Types */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-blue-500" />
          Sınavlara Göre Sorular
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {examTypes.map((exam) => (
            <Card key={exam.name} className="border-slate-200">
              <CardContent className="p-4">
                <div className={`inline-flex px-2 py-1 rounded-md text-xs font-bold mb-2 ${exam.color}`}>
                  {exam.name}
                </div>
                <p className="text-xs text-slate-500">{exam.desc}</p>
                <p className="text-lg font-bold text-slate-900 mt-1">{exam.count} soru</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Subjects Overview */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-emerald-500" />
          Dersler
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {subjects.map((subject) => (
            <Card
              key={subject.id}
              className="border-slate-200 cursor-pointer hover:shadow-md transition-all"
              onClick={() => navigate(`/dersler/${subject.id}`)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`${subject.color} p-2 rounded-lg`}>
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{subject.name}</h3>
                    <p className="text-xs text-slate-500">{subject.topics.length} konu • {questionBank.filter(q => q.subject === subject.id).length} soru</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {subject.examTypes.map(type => (
                    <span key={type} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                      {type}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
