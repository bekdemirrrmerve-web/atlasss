import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Printer, Trash2, FileText, Download, X, Save } from 'lucide-react';
import { toast } from 'sonner';
import jsPDF from 'jspdf';

interface PDFItem {
  type: string;
  content: string;
  subject: string;
  topic: string;
  addedAt: string;
}

export default function PDFGenerator() {
  const [items, setItems] = useState<PDFItem[]>([]);
  const [title, setTitle] = useState('Sınav Çalışma Notlarım');
  const [note, setNote] = useState('');

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('pdf-content') || '[]');
    setItems(stored);
  }, []);

  const saveToStorage = (newItems: PDFItem[]) => {
    localStorage.setItem('pdf-content', JSON.stringify(newItems));
    setItems(newItems);
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    saveToStorage(newItems);
    toast.success('İçerik kaldırıldı!');
  };

  const clearAll = () => {
    saveToStorage([]);
    toast.success('Tüm içerik temizlendi!');
  };

  const addNote = () => {
    if (!note.trim()) return;
    const newItem: PDFItem = {
      type: 'Not',
      content: note,
      subject: 'Genel',
      topic: 'Not',
      addedAt: new Date().toLocaleString('tr-TR')
    };
    saveToStorage([...items, newItem]);
    setNote('');
    toast.success('Not eklendi!');
  };

  const generatePDF = () => {
    if (items.length === 0) {
      toast.error('PDF oluşturmak için en az bir içerik ekleyin!');
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let y = 20;

    // Header
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 35, 'F');

    doc.setTextColor(251, 191, 36);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(title, margin, 25);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Sınav Akademi - ${new Date().toLocaleDateString('tr-TR')}`, pageWidth - margin, 25, { align: 'right' });

    y = 50;

    // Items
    items.forEach((item, idx) => {
      // Check if we need a new page
      if (y > 270) {
        doc.addPage();
        y = 20;
      }

      // Item header
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 4, pageWidth - 2 * margin, 10, 'F');

      // Type badge
      const typeColors: Record<string, [number, number, number]> = {
        'Formül': [16, 185, 129],
        'Soru': [139, 92, 246],
        'Konu Anlatımı': [59, 130, 246],
        'Sınav İpucu': [245, 158, 11],
        'Ezberleme Tekniği': [244, 63, 94],
        'Not': [107, 114, 128],
      };
      const color = typeColors[item.type] || [107, 114, 128];

      doc.setFillColor(color[0], color[1], color[2]);
      doc.roundedRect(margin + 2, y - 3, 25, 8, 2, 2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(item.type, margin + 5, y + 2.5);

      // Subject & Topic
      doc.setTextColor(100, 116, 139);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text(`${item.subject} - ${item.topic}`, margin + 30, y + 2.5);

      // Content
      y += 12;
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');

      const lines = doc.splitTextToSize(item.content, pageWidth - 2 * margin);
      lines.forEach((line: string) => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, margin, y);
        y += 4.5;
      });

      y += 6;

      // Separator
      if (idx < items.length - 1) {
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.3);
        doc.line(margin, y - 3, pageWidth - margin, y - 3);
      }
    });

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(8);
      doc.text(`Sayfa ${i} / ${pageCount}`, pageWidth / 2, 290, { align: 'center' });
      doc.text('Sınav Akademi - www.sinavakademi.com', margin, 290);
    }

    doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
    toast.success('PDF oluşturuldu ve indirildi!');
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Formül': 'bg-emerald-100 text-emerald-700',
      'Soru': 'bg-violet-100 text-violet-700',
      'Konu Anlatımı': 'bg-blue-100 text-blue-700',
      'Sınav İpucu': 'bg-amber-100 text-amber-700',
      'Ezberleme Tekniği': 'bg-rose-100 text-rose-700',
      'Not': 'bg-slate-100 text-slate-700',
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Printer className="h-7 w-7 text-indigo-500" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900">PDF Oluşturucu</h1>
            <p className="text-sm text-slate-500">Çalışma notlarınızı PDF olarak hazırlayın</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={clearAll}>
            <Trash2 className="h-4 w-4 mr-1" /> Temizle
          </Button>
          <Button size="sm" onClick={generatePDF} className="bg-indigo-600 hover:bg-indigo-700">
            <Download className="h-4 w-4 mr-1" /> PDF İndir
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {['Formül', 'Soru', 'Konu Anlatımı', 'Sınav İpucu', 'Ezberleme Tekniği', 'Not'].map(type => {
          const count = items.filter(i => i.type === type).length;
          if (count === 0) return null;
          return (
            <Card key={type} className="border-slate-200">
              <CardContent className="p-3 flex items-center gap-2">
                <Badge className={`text-xs ${getTypeColor(type)}`}>{type}</Badge>
                <span className="text-lg font-bold text-slate-900">{count}</span>
              </CardContent>
            </Card>
          );
        })}
        <Card className="border-slate-200">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-slate-900">{items.length}</p>
            <p className="text-xs text-slate-500">Toplam İçerik</p>
          </CardContent>
        </Card>
      </div>

      {/* Title Input */}
      <Card className="border-slate-200">
        <CardContent className="p-4">
          <label className="text-sm font-medium text-slate-700 mb-1 block">PDF Başlığı</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="PDF başlığı girin"
          />
        </CardContent>
      </Card>

      {/* Add Note */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Kişisel Not Ekle
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            placeholder="Kendi notlarınızı buraya yazın..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <Button onClick={addNote} size="sm">
            <Save className="h-4 w-4 mr-1" /> Not Ekle
          </Button>
        </CardContent>
      </Card>

      {/* Items List */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">PDF İçeriği</h2>
        {items.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-lg">
            <Printer className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Henüz içerik eklenmemiş.</p>
            <p className="text-sm text-slate-400">Dersler, formüller, sorular ve ipuçları sayfalarından içerik ekleyebilirsiniz.</p>
          </div>
        )}
        {items.map((item, idx) => (
          <Card key={idx} className="border-slate-200 hover:shadow-sm transition-all">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={`text-[10px] ${getTypeColor(item.type)}`}>{item.type}</Badge>
                    <span className="text-xs text-slate-500">{item.subject} - {item.topic}</span>
                    <span className="text-xs text-slate-400">{item.addedAt}</span>
                  </div>
                  <div className="text-sm text-slate-700 whitespace-pre-wrap">{item.content}</div>
                </div>
                <Button size="sm" variant="ghost" onClick={() => removeItem(idx)} className="ml-2">
                  <X className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Download Button */}
      {items.length > 0 && (
        <div className="flex justify-center pb-6">
          <Button onClick={generatePDF} size="lg" className="bg-indigo-600 hover:bg-indigo-700">
            <Download className="h-5 w-5 mr-2" />
            PDF Oluştur ve İndir
          </Button>
        </div>
      )}
    </div>
  );
}
