import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { subjects } from '@/data/subjects';
import { CalendarCheck, Plus, Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface StudyTask {
  id: string;
  subject: string;
  topic: string;
  date: string;
  duration: number;
  completed: boolean;
}

interface StudyPlannerProps {
  studyPlan: StudyTask[];
  setStudyPlan: React.Dispatch<React.SetStateAction<StudyTask[]>>;
}

export default function StudyPlanner({ studyPlan, setStudyPlan }: StudyPlannerProps) {
  const [newTask, setNewTask] = useState({ subject: '', topic: '', date: '', duration: 60 });
  const [selectedSubject, setSelectedSubject] = useState('');

  const selectedSubjectData = subjects.find(s => s.id === selectedSubject);

  const addTask = () => {
    if (!newTask.subject || !newTask.topic || !newTask.date) {
      toast.error('Lütfen tüm alanları doldurun!');
      return;
    }

    const task: StudyTask = {
      id: Date.now().toString(),
      subject: newTask.subject,
      topic: newTask.topic,
      date: newTask.date,
      duration: newTask.duration,
      completed: false
    };

    setStudyPlan(prev => [...prev, task]);
    setNewTask({ subject: '', topic: '', date: '', duration: 60 });
    setSelectedSubject('');
    toast.success('Görev eklendi!');
  };

  const toggleTask = (id: string) => {
    setStudyPlan(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setStudyPlan(prev => prev.filter(t => t.id !== id));
    toast.success('Görev silindi!');
  };

  const completedCount = studyPlan.filter(t => t.completed).length;
  const completedDuration = studyPlan.filter(t => t.completed).reduce((a, t) => a + t.duration, 0);

  // Group by date
  const grouped = studyPlan.reduce((acc, task) => {
    if (!acc[task.date]) acc[task.date] = [];
    acc[task.date].push(task);
    return acc;
  }, {} as Record<string, StudyTask[]>);

  const sortedDates = Object.keys(grouped).sort();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <CalendarCheck className="h-7 w-7 text-cyan-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Çalışma Planı</h1>
          <p className="text-sm text-slate-500">Kişisel çalışma programı oluşturun ve takip edin</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-slate-200">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">{studyPlan.length}</p>
            <p className="text-xs text-slate-500">Toplam Görev</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{completedCount}</p>
            <p className="text-xs text-slate-500">Tamamlanan</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">{Math.round(completedDuration / 60 * 10) / 10}sa</p>
            <p className="text-xs text-slate-500">Çalışılan Süre</p>
          </CardContent>
        </Card>
      </div>

      {/* Add Task */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Yeni Görev Ekle
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Select
            value={selectedSubject}
            onValueChange={(val) => {
              setSelectedSubject(val);
              setNewTask(prev => ({ ...prev, subject: val, topic: '' }));
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Ders seçin" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map(s => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={newTask.topic}
            onValueChange={(val) => setNewTask(prev => ({ ...prev, topic: val }))}
            disabled={!selectedSubjectData}
          >
            <SelectTrigger>
              <SelectValue placeholder="Konu seçin" />
            </SelectTrigger>
            <SelectContent>
              {selectedSubjectData?.topics.map(t => (
                <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            type="date"
            value={newTask.date}
            onChange={(e) => setNewTask(prev => ({ ...prev, date: e.target.value }))}
          />

          <Select
            value={newTask.duration.toString()}
            onValueChange={(val) => setNewTask(prev => ({ ...prev, duration: Number(val) }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Süre seçin" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="25">25 dk (Pomodoro)</SelectItem>
              <SelectItem value="45">45 dk</SelectItem>
              <SelectItem value="60">1 saat</SelectItem>
              <SelectItem value="90">1.5 saat</SelectItem>
              <SelectItem value="120">2 saat</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={addTask} className="w-full">
            <Plus className="h-4 w-4 mr-1" /> Görev Ekle
          </Button>
        </CardContent>
      </Card>

      {/* Tasks by Date */}
      {sortedDates.length > 0 ? (
        <div className="space-y-4">
          {sortedDates.map(date => (
            <Card key={date} className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-500" />
                  {new Date(date).toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })}
                  <Badge variant="secondary" className="text-xs">
                    {grouped[date].filter(t => t.completed).length}/{grouped[date].length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {grouped[date].map(task => (
                  <div
                    key={task.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      task.completed ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <button onClick={() => toggleTask(task.id)}>
                        {task.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-400" />
                        )}
                      </button>
                      <div>
                        <p className={`text-sm font-medium ${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                          {task.topic}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px]">{task.subject}</Badge>
                          <span className="text-xs text-slate-500">{task.duration} dk</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => deleteTask(task.id)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <CalendarCheck className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">Henüz görev eklenmemiş.</p>
          <p className="text-sm text-slate-400">Yukarıdan yeni görevler ekleyebilirsiniz.</p>
        </div>
      )}
    </div>
  );
}
