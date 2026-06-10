import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { memoryTechniques } from '@/data/subjects';
import { Brain, Microscope, Sparkles, ChevronDown, ChevronUp, Beaker, FileText, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

export default function MemoryTechniques() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = selectedCategory === 'all'
    ? memoryTechniques
    : memoryTechniques.filter(t => t.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleAddToPDF = (tech: typeof memoryTechniques[0]) => {
    const existing = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    existing.push({
      type: 'Ezberleme Tekniği',
      content: `${tech.name}\nKategori: ${tech.category}\n\n${tech.description}\n\nBilimsel Açıklama:\n${tech.science}\n\nAdımlar:\n${tech.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nÖrnek:\n${tech.example}`,
      subject: 'Ezberleme Teknikleri',
      topic: tech.category,
      addedAt: new Date().toLocaleString('tr-TR')
    });
    localStorage.setItem('pdf-content', JSON.stringify(existing));
    toast.success('Teknik PDF içeriğine eklendi!');
  };

  const categories = [
    { id: 'all', label: 'Tümü', icon: BookOpen },
    { id: 'nöroloji', label: 'Nöroloji', icon: Microscope },
    { id: 'psikoloji', label: 'Psikoloji', icon: Brain },
    { id: 'genel', label: 'Genel', icon: Sparkles },
  ];

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'nöroloji': return 'bg-purple-100 text-purple-700';
      case 'psikoloji': return 'bg-blue-100 text-blue-700';
      case 'genel': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <Brain className="h-7 w-7 text-rose-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Ezberleme Teknikleri</h1>
          <p className="text-sm text-slate-500">Beyin ve psikoloji bilimine dayalı öğrenme stratejileri</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <Button
            key={cat.id}
            size="sm"
            variant={selectedCategory === cat.id ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(cat.id)}
            className="flex items-center gap-1"
          >
            <cat.icon className="h-3.5 w-3.5" />
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Techniques */}
      <div className="space-y-4">
        {filtered.map((tech) => (
          <Card key={tech.id} className="border-slate-200 hover:shadow-md transition-all">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${getCategoryColor(tech.category)}`}>
                    {tech.category === 'nöroloji' ? (
                      <Microscope className="h-5 w-5" />
                    ) : tech.category === 'psikoloji' ? (
                      <Brain className="h-5 w-5" />
                    ) : (
                      <Sparkles className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{tech.name}</h3>
                    <Badge className={`text-[10px] mt-1 ${getCategoryColor(tech.category)}`}>
                      {tech.category.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => handleAddToPDF(tech)}>
                  <FileText className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-sm text-slate-700 mb-3">{tech.description}</p>

              <Button
                size="sm"
                variant="ghost"
                className="text-rose-600"
                onClick={() => toggleExpand(tech.id)}
              >
                {expandedId === tech.id ? (
                  <>Detayları Gizle <ChevronUp className="h-3 w-3 ml-1" /></>
                ) : (
                  <>Detayları Göster <ChevronDown className="h-3 w-3 ml-1" /></>
                )}
              </Button>

              {expandedId === tech.id && (
                <div className="mt-4 space-y-4">
                  {/* Science */}
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="text-sm font-bold text-purple-800 flex items-center gap-2 mb-2">
                      <Beaker className="h-4 w-4" />
                      Bilimsel Açıklama
                    </h4>
                    <p className="text-sm text-purple-700">{tech.science}</p>
                  </div>

                  {/* Steps */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 mb-2">Adımlar:</h4>
                    <div className="space-y-2">
                      {tech.steps.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-slate-50 rounded-lg p-3">
                          <div className="bg-rose-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {idx + 1}
                          </div>
                          <p className="text-sm text-slate-700">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Example */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="text-sm font-bold text-amber-800 mb-2">Örnek Uygulama:</h4>
                    <p className="text-sm text-amber-700">{tech.example}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Microscope className="h-5 w-5 text-purple-500" />
              <h3 className="font-bold text-slate-900">Nöroloji Tabanlı</h3>
            </div>
            <p className="text-sm text-slate-600">Beynin doğal çalışma mekanizmalarını kullanan teknikler. Zihin haritaları, mekân tekniği, aralıklı tekrar gibi.</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-5 w-5 text-blue-500" />
              <h3 className="font-bold text-slate-900">Psikoloji Tabanlı</h3>
            </div>
            <p className="text-sm text-slate-600">Öğrenme psikolojisine dayalı teknikler. Pomodoro, Feynman, karışık çalışma gibi.</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-emerald-500" />
              <h3 className="font-bold text-slate-900">Genel Teknikler</h3>
            </div>
            <p className="text-sm text-slate-600">Hem nörolojik hem psikolojik prensiplere dayalı pratik teknikler. Mnemonik, Cornell not alma gibi.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
