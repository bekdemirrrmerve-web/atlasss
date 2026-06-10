import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getAllFormulas } from '@/data/subjects';
import { Calculator, Search, FileText } from 'lucide-react';
import { toast } from 'sonner';

export default function Formulas() {
  const [search, setSearch] = useState('');
  const allFormulas = getAllFormulas();

  const filtered = search.length > 0
    ? allFormulas.filter(f =>
        f.formula.name.toLowerCase().includes(search.toLowerCase()) ||
        f.formula.formula.toLowerCase().includes(search.toLowerCase()) ||
        f.formula.description.toLowerCase().includes(search.toLowerCase()) ||
        f.formula.category.toLowerCase().includes(search.toLowerCase()) ||
        f.subject.toLowerCase().includes(search.toLowerCase()) ||
        f.topic.toLowerCase().includes(search.toLowerCase())
      )
    : allFormulas;

  const handleAddToPDF = (formula: typeof allFormulas[0]) => {
    const existing = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    existing.push({
      type: 'Formül',
      content: `${formula.formula.name}\n${formula.formula.formula}\n${formula.formula.description}\nÖrnek: ${formula.formula.example}`,
      subject: formula.subject,
      topic: formula.topic,
      addedAt: new Date().toLocaleString('tr-TR')
    });
    localStorage.setItem('pdf-content', JSON.stringify(existing));
    toast.success('Formül PDF içeriğine eklendi!');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <Calculator className="h-7 w-7 text-emerald-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Formüller</h1>
          <p className="text-sm text-slate-500">{allFormulas.length} formül - Ders ve konu ara</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Formül, konu veya ders ara... (örn: Pisagor, Alan, Üçgen)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {search.length > 0 && (
        <p className="text-sm text-slate-500">
          "{search}" için {filtered.length} sonuç bulundu
        </p>
      )}

      <div className="space-y-3">
        {filtered.map((item, idx) => (
          <Card key={`${item.formula.id}-${idx}`} className="border-slate-200 border-l-4 border-l-emerald-500 hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">{item.subject}</Badge>
                    <Badge variant="secondary" className="text-xs">{item.topic}</Badge>
                    <Badge className="text-[10px] bg-emerald-100 text-emerald-700 hover:bg-emerald-100">{item.formula.category}</Badge>
                  </div>
                  <h3 className="font-semibold text-slate-900">{item.formula.name}</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 my-2 font-mono text-base text-slate-800 inline-block min-w-[200px]">
                    {item.formula.formula}
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{item.formula.description}</p>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
                    <p className="text-xs text-amber-800">
                      <strong>Örnek:</strong> {item.formula.example}
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="ml-2" onClick={() => handleAddToPDF(item)}>
                  <FileText className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Calculator className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">Aranan kriterlere uygun formül bulunamadı.</p>
        </div>
      )}
    </div>
  );
}
