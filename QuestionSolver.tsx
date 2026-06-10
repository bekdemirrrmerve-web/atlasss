import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { subjects } from '@/data/subjects';
import { questionBank } from '@/data/questionBank';
import { getAllFormulas } from '@/data/subjects';
import { FlaskConical, Send, MessageSquare, BookOpen, Lightbulb } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  type?: 'answer' | 'formula' | 'tip';
}

export default function QuestionSolver() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Merhaba! Ben Sınav Akademi nin akıllı soru asistanıyım. Bana matematik, geometri, Türkçe, tarih, coğrafya, vatandaşlık, eğitim bilimleri ve fen bilimleri ile ilgili sorular sorabilirsiniz. Formül hatırlatması, çözüm adımı veya konu anlatımı isteyebilirsiniz.',
      type: 'answer'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const findAnswer = (question: string): string => {
    const lower = question.toLowerCase();

    // Soru bankasından eşleşme ara
    const matches = questionBank.filter(q => {
      const qLower = q.question.toLowerCase();
      return lower.split(' ').some(word => word.length > 2 && qLower.includes(word));
    });

    if (matches.length > 0) {
      const best = matches[0];
      return `Benzer bir soru buldum!\n\n**Soru:** ${best.question}\n**Cevap:** ${best.answer}\n**Çözüm:** ${best.solution}${best.formulaHint ? `\n**Formül İpucu:** ${best.formulaHint}` : ''}`;
    }

    // Formül araması
    const formulas = getAllFormulas();
    const formulaMatches = formulas.filter(f => {
      return lower.split(' ').some(word =>
        word.length > 2 && (
          f.formula.name.toLowerCase().includes(word) ||
          f.formula.description.toLowerCase().includes(word) ||
          f.topic.toLowerCase().includes(word)
        )
      );
    });

    if (formulaMatches.length > 0) {
      const f = formulaMatches[0];
      return `İlgili formülü buldum!\n\n**${f.formula.name}** (${f.subject} - ${f.topic})\n**Formül:** ${f.formula.formula}\n**Açıklama:** ${f.formula.description}\n**Örnek:** ${f.formula.example}`;
    }

    // Konu anlatımı araması
    for (const subject of subjects) {
      for (const topic of subject.topics) {
        if (lower.includes(topic.name.toLowerCase()) || topic.name.toLowerCase().includes(lower.slice(0, 10))) {
          const formulas = topic.formulas || [];
          const formulaText = formulas.length > 0
            ? `\n\n**Önemli Formüller:**\n${formulas.map(f => `- ${f.name}: ${f.formula}`).join('\n')}`
            : '';

          return `**${topic.name}** konusu hakkında bilgi:\n\n${topic.content.slice(0, 800)}...${formulaText}\n\nDetaylı bilgi için Dersler bölümüne göz atabilirsiniz.`;
        }
      }
    }

    // Matematiksel işlem
    if (lower.match(/[\d+\-*/^√().\s]+/) && (lower.includes('=') || lower.includes('kaç') || lower.includes('hesapla'))) {
      // Temel işlemler
      const numbers = lower.match(/\d+/g);
      if (numbers && numbers.length >= 2) {
        if (lower.includes('toplam') || lower.includes('+')) {
          const sum = numbers.map(Number).reduce((a, b) => a + b, 0);
          return `Toplam: ${numbers.join(' + ')} = ${sum}`;
        }
        if (lower.includes('fark') || lower.includes('-')) {
          const diff = Number(numbers[0]) - Number(numbers[1]);
          return `Fark: ${numbers[0]} - ${numbers[1]} = ${diff}`;
        }
        if (lower.includes('çarp') || lower.includes('×')) {
          const prod = Number(numbers[0]) * Number(numbers[1]);
          return `Çarpım: ${numbers[0]} × ${numbers[1]} = ${prod}`;
        }
        if (lower.includes('böl') || lower.includes('/')) {
          const quot = Number(numbers[0]) / Number(numbers[1]);
          return `Bölüm: ${numbers[0]} ÷ ${numbers[1]} = ${quot}`;
        }
      }
    }

    // Genel cevap
    return `Bu soruya doğrudan bir cevabım yok, ancak size yardımcı olmaya çalışayım!\n\n**Önerilerim:**\n1. Sorunuzu daha spesifik yazın (örn: "Pisagor teoremi nedir?")\n2. Formül sormak için konu adı belirtin\n3. Soru bankasından benzer sorular için anahtar kelime kullanın\n4. Konu anlatımı için "[Konu adı] anlat" yazın\n\nYardımcı olabileceğim konular: Matematik, Geometri, Türkçe, Tarih, Coğrafya, Vatandaşlık, Eğitim Bilimleri, Fen Bilimleri`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const answer = findAnswer(input);
      const assistantMsg: ChatMessage = { role: 'assistant', content: answer, type: 'answer' };
      setMessages(prev => [...prev, assistantMsg]);
      setIsLoading(false);
    }, 800);
  };

  const quickQuestions = [
    'Pisagor teoremi nedir?',
    'Olasılık formülü nedir?',
    'KPSS sınavında en çok hangi konular sorulur?',
    'Denklem çözme yöntemleri nelerdir?',
    'Paragraf sorularında dikkat edilmesi gerekenler',
  ];

  return (
    <div className="space-y-4 max-w-4xl mx-auto h-[calc(100vh-120px)] flex flex-col">
      <div className="flex items-center gap-3">
        <FlaskConical className="h-7 w-7 text-orange-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Soru Çözücü</h1>
          <p className="text-sm text-slate-500">Akıllı soru asistanı - Soru sorun, cevap alın</p>
        </div>
      </div>

      <Card className="flex-1 flex flex-col border-slate-200 overflow-hidden">
        <CardContent className="flex-1 flex flex-col p-0">
          <div className="flex-1 overflow-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg p-3 ${
                  msg.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-800'
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    {msg.role === 'assistant' ? (
                      <BookOpen className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <MessageSquare className="h-4 w-4" />
                    )}
                    <span className="text-xs font-medium">{msg.role === 'user' ? 'Siz' : 'Asistan'}</span>
                  </div>
                  <div className="text-sm whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-slate-500 mb-2">Hazır sorular:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, i) => (
                  <Button
                    key={i}
                    size="sm"
                    variant="outline"
                    className="text-xs"
                    onClick={() => {
                      setInput(q);
                    }}
                  >
                    <Lightbulb className="h-3 w-3 mr-1" />
                    {q}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex gap-2">
              <Textarea
                placeholder="Sorunuzu yazın... (örn: x²-5x+6=0 denklemini çöz)"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                className="min-h-[60px] resize-none"
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()} className="self-end">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
