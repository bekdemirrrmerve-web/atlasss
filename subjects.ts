import type { Subject, MemoryTechnique, ExamTip } from '@/types';

export const subjects: Subject[] = [
  {
    id: 'matematik',
    name: 'Matematik',
    icon: 'Calculator',
    color: 'bg-blue-500',
    examTypes: ['DGS', 'ALES', 'KPSS', 'YKS', 'YDS'],
    topics: [
      {
        id: 'temel-kavramlar',
        name: 'Temel Kavramlar',
        examFrequency: 'high',
        content: `Sayı: Sayıların oluşturduğu kümeye sayı kümesi denir. Doğal sayılar, tam sayılar, rasyonel sayılar, irrasyonel sayılar ve reel sayılar olmak üzere 5 alt kümeye ayrılır.

Doğal Sayılar (N): N = {0, 1, 2, 3, ...}
Tam Sayılar (Z): Z = {..., -2, -1, 0, 1, 2, ...}
Rasyonel Sayılar (Q): Q = {a/b : a,b ∈ Z, b ≠ 0}
Reel Sayılar (R): Rasyonel ve irrasyonel sayıların birleşimi

Tek Sayı: 2n+1 şeklinde yazılabilen sayılardır. (n ∈ Z)
Çift Sayı: 2n şeklinde yazılabilen sayılardır. (n ∈ Z)

Ardışık Sayılar:
• n tane ardışık tam sayının toplamı = n × (ortanca terim)
• n tane ardışık tek sayının toplamı = n²
• 1 den n'e kadar olan sayıların toplamı = n(n+1)/2

Asal Sayılar: 1 ve kendisinden başka pozitif böleni olmayan 1'den büyük doğal sayılardır. (2, 3, 5, 7, 11, 13, ...)

Bölen Sayısı: Bir sayının asal çarpanlarına ayrılmış hali p₁^a × p₂^b × p₃^c ise, pozitif bölen sayısı = (a+1)(b+1)(c+1)`,
        formulas: [
          { id: 'f1', name: 'n tam sayının toplamı', formula: '1 + 2 + ... + n = n(n+1)/2', description: '1 den n e kadar olan doğal sayıların toplamı', example: '1+2+...+10 = 10×11/2 = 55', category: 'Temel Kavramlar' },
          { id: 'f2', name: 'n tek sayının toplamı', formula: '1 + 3 + 5 + ... + (2n-1) = n²', description: 'İlk n tek doğal sayının toplamı', example: '1+3+5+7 = 4² = 16', category: 'Temel Kavramlar' },
          { id: 'f3', name: 'n çift sayının toplamı', formula: '2 + 4 + 6 + ... + 2n = n(n+1)', description: 'İlk n çift doğal sayının toplamı', example: '2+4+6 = 3×4 = 12', category: 'Temel Kavramlar' },
          { id: 'f4', name: 'Bölen sayısı', formula: 'τ(n) = (a+1)(b+1)...', description: 'Asal çarpanlara ayrılmış p^a × q^b için', example: '12 = 2²×3¹ → (2+1)(1+1) = 6 bölen', category: 'Temel Kavramlar' },
          { id: 'f5', name: 'Bölenler toplamı', formula: 'σ(n) = [(p^(a+1)-1)/(p-1)] × [(q^(b+1)-1)/(q-1)]', description: 'Tüm pozitif bölenlerin toplamı', example: '6 = 2¹×3¹ → (4-1)/(2-1) × (9-1)/(3-1) = 3×4 = 12', category: 'Temel Kavramlar' },
        ],
        examples: [
          { id: 'e1', question: 'İlk 20 doğal sayının toplamı kaçtır?', solution: '1+2+...+20 = 20×21/2 = 210', hint: 'Formül: n(n+1)/2, burada n=20', difficulty: 'easy', examType: 'DGS' },
          { id: 'e2', question: '360 sayısının pozitif tam bölen sayısı kaçtır?', solution: '360 = 2³ × 3² × 5¹ → (3+1)(2+1)(1+1) = 4×3×2 = 24', hint: 'Önce asal çarpanlara ayır, sonra üslerin bir fazlasını çarp', difficulty: 'medium', examType: 'KPSS' },
        ]
      },
      {
        id: 'bolme-bolunebilme',
        name: 'Bölme ve Bölünebilme',
        examFrequency: 'high',
        content: `Bölme İşlemi: A ÷ B = Kalan (K)
A = B × Q + K, burada 0 ≤ K < B

Bölünebilme Kuralları:
• 2 ile bölünebilme: Birler basamağı çift ise (0,2,4,6,8)
• 3 ile bölünebilme: Rakamlar toplamı 3'ün katı ise
• 4 ile bölünebilme: Son iki rakam 00 veya 4'ün katı ise
• 5 ile bölünebilme: Birler basamağı 0 veya 5 ise
• 9 ile bölünebilme: Rakamlar toplamı 9'un katı ise
• 10 ile bölünebilme: Birler basamağı 0 ise
• 11 ile bölünebilme: (Tek basamaklar toplamı) - (Çift basamaklar toplamı) = 11'in katı ise

EBOB: En Büyük Ortak Bölen
EKOK: En Küçük Ortak Kat

EBOB(a,b) × EKOK(a,b) = a × b

Asal sayılarla bölünebilme: p asal sayısı A sayısını bölerse, A ≡ 0 (mod p)`,
        formulas: [
          { id: 'f6', name: 'EBOB-EKOK Bağıntısı', formula: 'EBOB(a,b) × EKOK(a,b) = a × b', description: 'İki sayının EBOB ve EKOK çarpımı', example: 'EBOB(12,18)=6, EKOK(12,18)=36, 6×36=12×18=216', category: 'Bölünebilme' },
          { id: 'f7', name: 'Modüler Aritmetik', formula: 'a ≡ b (mod m) ↔ m | (a-b)', description: 'a ve b sayıları m modülünde denk ise', example: '17 ≡ 5 (mod 6) çünkü 17-5=12 ve 6|12', category: 'Bölünebilme' },
        ],
        examples: [
          { id: 'e3', question: 'İki doğal sayının EBOB u 6, EKOK u 120 tir. Bu sayılardan biri 24 ise diğeri kaçtır?', solution: 'EBOB × EKOK = a × b → 6 × 120 = 24 × b → b = 720/24 = 30', hint: 'EBOB-EKOK bağıntısını kullan', difficulty: 'medium', examType: 'ALES' },
          { id: 'e4', question: '5A72 sayısı 9 ile bölünebildiğine göre, A kaçtır?', solution: 'Rakamlar toplamı = 5+A+7+2 = 14+A. 9 ile bölünebilme için 14+A = 18 olmalı → A = 4', hint: 'Rakamlar toplamı 9 un katı olmalı', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'uslu-koklu',
        name: 'Üslü ve Köklü Sayılar',
        examFrequency: 'high',
        content: `Üslü Sayılar:
• a^m × a^n = a^(m+n)
• a^m ÷ a^n = a^(m-n)
• (a^m)^n = a^(m×n)
• (a×b)^n = a^n × b^n
• a^0 = 1 (a ≠ 0)
• a^(-n) = 1/a^n

Köklü Sayılar:
• ⁿ√a = a^(1/n)
• ⁿ√(a^m) = a^(m/n)
• ⁿ√a × ⁿ√b = ⁿ√(a×b)
• ⁿ√a ÷ ⁿ√b = ⁿ√(a/b)
• (ⁿ√a)^m = ⁿ√(a^m)

Rasyonelleştirme:
• 1/√a = √a / a
• 1/(√a ± √b) = (√a ∓ √b) / (a - b)`,
        formulas: [
          { id: 'f8', name: 'Üs Çarpma', formula: 'a^m × a^n = a^(m+n)', description: 'Tabanlar aynı ise üsler toplanır', example: '2³ × 2⁵ = 2⁸ = 256', category: 'Üslü Sayılar' },
          { id: 'f9', name: 'Üs Bölme', formula: 'a^m ÷ a^n = a^(m-n)', description: 'Tabanlar aynı ise üsler çıkarılır', example: '5⁷ ÷ 5⁴ = 5³ = 125', category: 'Üslü Sayılar' },
          { id: 'f10', name: 'Üs Üstü', formula: '(a^m)^n = a^(m×n)', description: 'Üsler çarpılır', example: '(3²)⁴ = 3⁸ = 6561', category: 'Üslü Sayılar' },
          { id: 'f11', name: 'Kök Dönüşümü', formula: 'ⁿ√(a^m) = a^(m/n)', description: 'Kök üslü sayıya dönüştürülür', example: '³√(5²) = 5^(2/3)', category: 'Köklü Sayılar' },
        ],
        examples: [
          { id: 'e5', question: '2^(x+3) = 64 ise x kaçtır?', solution: '64 = 2⁶ → x+3 = 6 → x = 3', hint: '64 ü 2 nin kuvveti olarak yaz', difficulty: 'easy', examType: 'DGS' },
          { id: 'e6', question: '(27)^(2/3) kaçtır?', solution: '27 = 3³ → (3³)^(2/3) = 3² = 9', hint: '27 yi 3 ün kuvveti olarak yaz, sonra üsler çarpılır', difficulty: 'medium', examType: 'ALES' },
        ]
      },
      {
        id: 'oranti-problem',
        name: 'Orantı ve Problemler',
        examFrequency: 'high',
        content: `Doğru Orantı: y = kx (k sabit)
Ters Orantı: y = k/x (k sabit)

Yaş Problemleri:
• Herkes eşit yaş alır/verir
• Yaş farkı hiçbir zaman değişmez

Hareket Problemleri:
• Yol = Hız × Zaman
• Akıntılı problemlerde: V_geri = V_çık - V_akıntı

İşçi Problemleri:
• Bir işçi bir işi x günde bitiriyorsa, 1 günde işin 1/x ini bitirir
• Birlikte çalışma: 1/A + 1/B = 1/x

Yüzde Problemleri:
• %x artış: Yeni değer = İlk değer × (100+x)/100
• %x azalış: Yeni değer = İlk değer × (100-x)/100

Kar-Zarar:
• Kar = Satış - Maliyet
• Kar % = (Kar/Maliyet) × 100
• Zarar % = (Zarar/Maliyet) × 100`,
        formulas: [
          { id: 'f12', name: 'Yol-Hız-Zaman', formula: 'Yol = Hız × Zaman', description: 'Hareket problemlerinin temel formülü', example: '60 km/sa hızla 3 saatte 180 km yol alınır', category: 'Problemler' },
          { id: 'f13', name: 'Kar Oranı', formula: 'K% = (S - M)/M × 100', description: 'Satış fiyatı S, Maliyet M', example: 'Maliyet 80 TL, Satış 100 TL → K% = (100-80)/80 × 100 = 25%', category: 'Problemler' },
          { id: 'f14', name: 'Birlikte İş', formula: '1/A + 1/B = 1/x', description: 'A işçisi A günde, B işçisi B günde bitirirse', example: 'A=6 gün, B=3 gün → 1/6+1/3=1/2 → x=2 gün', category: 'Problemler' },
          { id: 'f15', name: 'Faiz', formula: 'F = A × n × t / 100', description: 'A:AnaPara, n:FaizOranı, t:Süre', example: '1000 TL %20 faizle 2 yılda 400 TL faiz getirir', category: 'Problemler' },
        ],
        examples: [
          { id: 'e7', question: 'Bir işçi bir işi 12 günde, diğeri 18 günde bitirebiliyor. Birlikte kaç günde bitirirler?', solution: '1/12 + 1/18 = (3+2)/36 = 5/36 = 1/x → x = 36/5 = 7.2 gün', hint: 'Her işçinin 1 günlük işini topla, tersini al', difficulty: 'medium', examType: 'KPSS' },
          { id: 'e8', question: 'Bir ürün %20 karla 240 TL ye satılıyor. Maliyeti kaçtır?', solution: 'M × 1.20 = 240 → M = 240/1.20 = 200 TL', hint: 'Satış = Maliyet × 1.20 (kar %20)', difficulty: 'medium', examType: 'DGS' },
        ]
      },
      {
        id: 'denklem-esitsizlik',
        name: 'Denklem ve Eşitsizlikler',
        examFrequency: 'high',
        content: `Birinci Dereceden Denklem: ax + b = 0 → x = -b/a

İkinci Dereceden Denklem: ax² + bx + c = 0
• Diskriminant: Δ = b² - 4ac
• Kökler: x₁,₂ = (-b ± √Δ) / 2a
• Kökler toplamı: x₁ + x₂ = -b/a
• Kökler çarpımı: x₁ × x₂ = c/a

Eşitsizlikler:
• a > b ve c > 0 ise: ac > bc ve a/c > b/c
• a > b ve c < 0 ise: ac < bc (işaret değişir!)
• |x| < a ise: -a < x < a
• |x| > a ise: x < -a veya x > a

Mutlak Değer:
• |x| = x (x ≥ 0)
• |x| = -x (x < 0)
• |x-y| = x-y (x ≥ y)
• |x-y| = y-x (x < y)`,
        formulas: [
          { id: 'f16', name: 'İkinci Derece Kökler', formula: 'x = (-b ± √(b²-4ac)) / 2a', description: 'ax²+bx+c=0 için kök formülü', example: 'x²-5x+6=0 → x=(5±√(25-24))/2 → x₁=3, x₂=2', category: 'Denklemler' },
          { id: 'f17', name: 'Kökler Toplamı', formula: 'x₁ + x₂ = -b/a', description: 'İkinci derece denklemin kökleri toplamı', example: 'x²-5x+6=0 → x₁+x₂ = 5', category: 'Denklemler' },
          { id: 'f18', name: 'Kökler Çarpımı', formula: 'x₁ × x₂ = c/a', description: 'İkinci derece denklemin kökleri çarpımı', example: 'x²-5x+6=0 → x₁×x₂ = 6', category: 'Denklemler' },
          { id: 'f19', name: 'Diskriminant', formula: 'Δ = b² - 4ac', description: 'Δ>0: 2 kök, Δ=0: 1 kök, Δ<0: reel kök yok', example: 'x²+4x+4=0 → Δ=16-16=0 → çift kök x=-2', category: 'Denklemler' },
        ],
        examples: [
          { id: 'e9', question: 'x² - 7x + 12 = 0 denkleminin kökleri kaçtır?', solution: 'x = (7 ± √(49-48))/2 = (7 ± 1)/2 → x₁=4, x₂=3', hint: 'Diskriminantı hesapla, sonra kök formülünü uygula', difficulty: 'easy', examType: 'DGS' },
          { id: 'e10', question: '|2x - 6| < 4 eşitsizliğini sağlayan kaç tane tam sayı vardır?', solution: '-4 < 2x-6 < 4 → 2 < 2x < 10 → 1 < x < 5 → x ∈ {2,3,4} = 3 sayı', hint: '|A|<B ise -B<A<B olur', difficulty: 'medium', examType: 'ALES' },
        ]
      },
      {
        id: 'kümeler-fonksiyon',
        name: 'Kümeler ve Fonksiyonlar',
        examFrequency: 'medium',
        content: `Küme İşlemleri:
• Birleşim: A ∪ B = {x: x ∈ A veya x ∈ B}
• Kesişim: A ∩ B = {x: x ∈ A ve x ∈ B}
• Fark: A - B = {x: x ∈ A ve x ∉ B}
• Tümleyen: A' = {x: x ∈ E ve x ∉ A}

Kartezyen Çarpım: A × B = {(a,b): a ∈ A, b ∈ B}

Fonksiyon: A'dan B'ye bir f fonksiyonu: f: A → B
• Her eleman bir görüntüye sahip
• Bir elemanın tek görüntüsü olabilir

Fonksiyon Türleri:
• Birebir: f(x₁) = f(x₂) → x₁ = x₂
• Örten: f(A) = B (Her y ∈ B için x ∈ A var)
• İçine: f(A) ⊂ B
• Sabit: f(x) = c
• Birim: f(x) = x

Bileşke Fonksiyon: (f ∘ g)(x) = f(g(x))
Ters Fonksiyon: f⁻¹(y) = x ↔ f(x) = y`,
        formulas: [
          { id: 'f20', name: 'Küme Eleman Sayısı', formula: 's(A ∪ B) = s(A) + s(B) - s(A ∩ B)', description: 'İki kümenin birleşiminin eleman sayısı', example: 's(A)=10, s(B)=8, s(A∩B)=3 → s(A∪B)=15', category: 'Kümeler' },
          { id: 'f21', name: 'Bileşke Fonksiyon', formula: '(f ∘ g)(x) = f(g(x))', description: 'Önce g fonksiyonu, sonra f fonksiyonu', example: 'f(x)=2x, g(x)=x+1 → f(g(x))=2(x+1)=2x+2', category: 'Fonksiyonlar' },
          { id: 'f22', name: 'Ters Fonksiyon', formula: 'f⁻¹(y) = x ↔ f(x) = y', description: 'f fonksiyonunun tersi', example: 'f(x)=2x+3 → f⁻¹(x)=(x-3)/2', category: 'Fonksiyonlar' },
        ],
        examples: [
          { id: 'e11', question: 'f(x) = 3x - 2 ve g(x) = x² + 1 ise (f∘g)(2) kaçtır?', solution: 'g(2) = 4+1 = 5, f(5) = 15-2 = 13', hint: 'Önce iç fonksiyonu (g) hesapla, sonra f fonksiyonuna koy', difficulty: 'medium', examType: 'DGS' },
          { id: 'e12', question: 's(A∪B) = 25, s(A) = 18, s(B) = 15 ise s(A∩B) kaçtır?', solution: '25 = 18 + 15 - s(A∩B) → s(A∩B) = 33 - 25 = 8', hint: 'Birleşim formülünü kullan', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'sayi-basamak',
        name: 'Sayı Basamakları ve Değeri',
        examFrequency: 'medium',
        content: `Bir sayının basamak değeri: Rakamın bulunduğu basamağa göre değeri
Örnek: 345 sayısında 4 rakamının basamak değeri 40 tır.

Sayı Değeri: Rakamın kendi değeri (4 = 4)
Basamak Değeri: Rakam × Bulunduğu basamağın çarpanı

Üç basamaklı bir sayı: abc = 100a + 10b + c
Dört basamaklı bir sayı: abcd = 1000a + 100b + 10c + d

Rakamlar Toplamı: Bir sayının tüm rakamlarının toplamı
Örnek: 3456 sayısının rakamları toplamı = 3+4+5+6 = 18

Rakamlar Farkı: En büyük rakam - En küçük rakam`,
        formulas: [
          { id: 'f23', name: 'Üç Basamaklı Sayı', formula: 'abc = 100a + 10b + c', description: 'a,b,c rakamlarından oluşan sayı', example: '345 = 100×3 + 10×4 + 5 = 345', category: 'Sayı Basamakları' },
        ],
        examples: [
          { id: 'e13', question: 'abc üç basamaklı sayısının rakamları toplamı 12 dir. Bu sayıya 198 eklenirse elde edilen sayının rakamları toplamı kaç olur?', solution: 'abc + 198 = 100a+10b+c+198. Genel bir sonuç bulunamaz, örnek verelim: 345 (toplam=12), 345+198=543 (toplam=12)', hint: '198 = 200-2, bazı durumlarda rakamlar toplamı değişmez', difficulty: 'hard', examType: 'ALES' },
        ]
      },
      {
        id: 'permütasyon-kombinasyon',
        name: 'Permütasyon ve Kombinasyon',
        examFrequency: 'medium',
        content: `Faktöriyel: n! = n × (n-1) × (n-2) × ... × 2 × 1
Özel: 0! = 1, 1! = 1

Permütasyon: n elemanlı bir kümenin r elemanlı sıralamaları
P(n,r) = n! / (n-r)!

Kombinasyon: n elemanlı bir kümenin r elemanlı alt kümeleri
C(n,r) = n! / (r!(n-r)!)

Özellikler:
• C(n,0) = C(n,n) = 1
• C(n,r) = C(n, n-r)
• C(n,r) + C(n,r+1) = C(n+1, r+1)

Binom Açılımı: (a+b)^n = Σ C(n,k) × a^(n-k) × b^k (k=0 dan n e)

Permütasyonda sıra önemli, kombinasyonda sıra önemli değil.`,
        formulas: [
          { id: 'f24', name: 'Permütasyon', formula: 'P(n,r) = n! / (n-r)!', description: 'n elemanlı kümeden r elemanlı sıralama', example: 'P(5,2) = 5! / 3! = 5×4 = 20', category: 'Permütasyon' },
          { id: 'f25', name: 'Kombinasyon', formula: 'C(n,r) = n! / (r!(n-r)!)', description: 'n elemanlı kümeden r elemanlı alt küme', example: 'C(5,2) = 5! / (2!×3!) = (5×4)/(2×1) = 10', category: 'Kombinasyon' },
          { id: 'f26', name: 'Binom Açılımı', formula: '(a+b)^n = Σ C(n,k)a^(n-k)b^k', description: 'İki terimin n. kuvveti açılımı', example: '(x+y)³ = x³ + 3x²y + 3xy² + y³', category: 'Binom' },
          { id: 'f27', name: 'Binom Terim Sayısı', formula: 'n+1', description: '(a+b)^n açılımında terim sayısı', example: '(a+b)^5 açılımında 6 terim vardır', category: 'Binom' },
        ],
        examples: [
          { id: 'e14', question: '5 kişilik bir gruptan 3 kişilik kaç farklı komite seçilebilir?', solution: 'C(5,3) = 5! / (3!×2!) = (5×4)/(2×1) = 10', hint: 'Sıra önemli değil, kombinasyon kullan', difficulty: 'easy', examType: 'KPSS' },
          { id: 'e15', question: 'Bir sınıftaki 8 öğrenci bir sıranın 5 koltuğuna kaç farklı şekilde oturabilir?', solution: 'P(8,5) = 8! / 3! = 8×7×6×5×4 = 6720', hint: 'Sıra önemli, permütasyon kullan', difficulty: 'medium', examType: 'DGS' },
        ]
      },
      {
        id: 'olasilik-istatistik',
        name: 'Olasılık ve İstatistik',
        examFrequency: 'medium',
        content: `Olasılık: P(A) = İstenen durum / Tüm durumlar

Özellikler:
• 0 ≤ P(A) ≤ 1
• P(A) + P(A') = 1
• P(E) = 1 (Kesin olay)
• P(∅) = 0 (İmkansız olay)

Koşullu Olasılık: P(A|B) = P(A∩B) / P(B)

Bağımsız Olaylar: P(A∩B) = P(A) × P(B)

Ayrık Olaylar: P(A∪B) = P(A) + P(B)

Genel: P(A∪B) = P(A) + P(B) - P(A∩B)

Permütasyon-Kombinasyon ile Olasılık:
P(A) = Olayın gerçekleşme sayısı / Tüm durum sayısı

İstatistik:
• Aritmetik Ortalama: x̄ = (x₁ + x₂ + ... + xₙ) / n
• Medyan: Ortadaki değer (küçükten büyüğe sıralandığında)
• Mod: En çok tekrar eden değer
• Açıklık: En büyük - En küçük değer
• Standart Sapma: σ = √[Σ(x-x̄)² / n]`,
        formulas: [
          { id: 'f28', name: 'Olasılık', formula: 'P(A) = s(A) / s(E)', description: 'A olayının olasılığı', example: 'Bir zarın 3 gelme olasılığı = 1/6', category: 'Olasılık' },
          { id: 'f29', name: 'Koşullu Olasılık', formula: 'P(A|B) = P(A∩B) / P(B)', description: 'B olayı gerçekleşmişken A olayının olasılığı', example: 'Tek sayı gelmişken 3 gelme olasılığı = (1/6)/(3/6) = 1/3', category: 'Olasılık' },
          { id: 'f30', name: 'Aritmetik Ortalama', formula: 'x̄ = Σxᵢ / n', description: 'Sayıların toplamının adedine bölümü', example: '3,5,7,9 ortalama = (3+5+7+9)/4 = 6', category: 'İstatistik' },
          { id: 'f31', name: 'Standart Sapma', formula: 'σ = √[Σ(x-x̄)² / n]', description: 'Verilerin ortalamadan sapma ölçüsü', example: '2,4,6,8 için x̄=5, σ=√[(9+1+1+9)/4]=√5', category: 'İstatistik' },
        ],
        examples: [
          { id: 'e16', question: 'Bir madeni paranın 3 kez atılmasıyla 2 yazı 1 tura gelme olasılığı kaçtır?', solution: 'C(3,2) × (1/2)² × (1/2)¹ = 3 × 1/8 = 3/8', hint: 'Binom dağılımı kullan: C(3,2) × Y² × T¹', difficulty: 'medium', examType: 'ALES' },
          { id: 'e17', question: 'Bir zar atıldığında çift sayı gelme olasılığı kaçtır?', solution: 'Çift sayılar: {2,4,6}, P = 3/6 = 1/2', hint: 'İstenen durum / Tüm durumlar', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'sayi-problemleri',
        name: 'Sayı Problemleri',
        examFrequency: 'high',
        content: `Sayı Problemleri Genel Strateji:
1. Bilinmeyenleri değişkenle tanımla
2. Verilenleri matematiksel ifadeye çevir
3. Denklemi kur ve çöz

Tekli Sayı: 2n+1, Ardışık Tek Sayılar: 2n-1, 2n+1, 2n+3
Çiftli Sayı: 2n, Ardışık Çift Sayılar: 2n-2, 2n, 2n+2

Rakam Problemleri:
• İki basamaklı sayı: 10a + b
• Üç basamaklı sayı: 100a + 10b + c

Yaş Problemleri:
• Herkesin yaşı eşit artar
• Yaş farkı sabittir

Hane/Hane Problemleri:
• Sayının rakamları yer değiştirdiğinde yeni sayı oluşur`,
        formulas: [
          { id: 'f32', name: 'Ardışık Sayılar Toplamı', formula: 'Ortanca terim × Sayı adedi', description: 'Tek sayıda ardışık sayının toplamı', example: '4+5+6 = 5×3 = 15', category: 'Sayı Problemleri' },
        ],
        examples: [
          { id: 'e18', question: 'Bir sayının 3 katının 5 eksiği, sayının 2 katının 4 fazlasına eşittir. Bu sayı kaçtır?', solution: '3x - 5 = 2x + 4 → x = 9', hint: 'Denklem kur: 3x-5 = 2x+4', difficulty: 'easy', examType: 'DGS' },
        ]
      },
    ]
  },
  {
    id: 'geometri',
    name: 'Geometri',
    icon: 'Triangle',
    color: 'bg-green-500',
    examTypes: ['DGS', 'ALES', 'KPSS', 'YKS'],
    topics: [
      {
        id: 'acilar-dogru',
        name: 'Açılar ve Doğrular',
        examFrequency: 'high',
        content: `Açı Türleri:
• Dört açı: 90°
• Dar açı: 0° < a < 90°
• Geniş açı: 90° < a < 180°
• Tam açı: 180° (doğru açı)
• Refleks açı: 180° < a < 360°
• Tam dönel açı: 360°

Açıortay: Bir açıyı iki eşit parçaya bölen doğru
• Bir noktadan geçen açıortay sayısı bir tanedir

Doğrular Arası Açılar:
• Ters açılar eşittir
• Yandaş açılar toplamı 180°
• İç ters açılar eşittir ( paralel doğrularda )
• Dış ters açılar eşittir
• Karşılıklı iç açılar toplamı 180° ( paralel )

Komşe Bütünler Açılar: Toplamı 180° olan iki açı
Komşe Tamamlayan Açılar: Toplamı 90° olan iki açı`,
        formulas: [
          { id: 'f33', name: 'Üçgen İç Açılar', formula: 'İç açılar toplamı = 180°', description: 'Herhangi bir üçgenin iç açıları toplamı', example: '60°+70°+50°=180°', category: 'Açılar' },
          { id: 'f34', name: 'Üçgen Dış Açılar', formula: 'Dış açılar toplamı = 360°', description: 'Bir üçgenin dış açıları toplamı', example: '120°+110°+130°=360°', category: 'Açılar' },
          { id: 'f35', name: 'Dış Açı', formula: 'Bir dış açı = Komşu olmayan iki iç açı toplamı', description: 'Üçgenin bir köşesindeki dış açı', example: 'd(A) = B + C', category: 'Açılar' },
        ],
        examples: [
          { id: 'e19', question: 'Bir üçgenin iç açıları 2x, 3x ve 4x ise x kaçtır?', solution: '2x+3x+4x=180 → 9x=180 → x=20', hint: 'İç açılar toplamı 180°', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'ucgenler',
        name: 'Üçgenler',
        examFrequency: 'high',
        content: `Üçgen Eşitsizliği: |b-c| < a < b+c

Üçgen Çeşitleri:
• Eşkenar: Tüm kenarlar ve açılar eşit (60°)
• İkizkenar: İki kenar ve karşı açıları eşit
• Çeşitkenar: Tüm kenarlar farklı
• Dik: Bir açı 90°
• Dar açılı: Tüm açılar 90° den küçük
• Geniş açılı: Bir açı 90° den büyük

Özel Üçgenler:
• Dik üçgende: a² = b² + c² (Pisagor)
• 30-60-90 üçgeni: Kenarlar 1 : √3 : 2
• 45-45-90 üçgeni: Kenarlar 1 : 1 : √2
• Eşkenar üçgen: Yükseklik = a√3/2, Alan = a²√3/4

Alan Formülleri:
• Alan = (taban × yükseklik) / 2
• Alan = ½ × a × b × sin(C)
• Heron: Alan = √[s(s-a)(s-b)(s-c)], s = çevre/2

Açıortay Özellikleri:
• İç açıortaylar bir noktada kesişir (merkez)
• Açıortay kenarları oranlar: |BD|/|DC| = |AB|/|AC|`,
        formulas: [
          { id: 'f36', name: 'Pisagor', formula: 'a² = b² + c²', description: 'Dik üçgende hipotenüsün karesi', example: '3-4-5 üçgeni: 25 = 9 + 16', category: 'Üçgenler' },
          { id: 'f37', name: 'Eşkenar Üçgen Alan', formula: 'Alan = a²√3 / 4', description: 'Kenar uzunluğu a olan eşkenar üçgen', example: 'Kenar 4 ise Alan = 16√3/4 = 4√3', category: 'Üçgenler' },
          { id: 'f38', name: 'Üçgen Alan (sin)', formula: 'Alan = ½ × a × b × sin(C)', description: 'İki kenar ve arasındaki açı ile alan', example: 'a=4, b=6, C=30° → Alan=½×4×6×½=6', category: 'Üçgenler' },
          { id: 'f39', name: 'Heron Formülü', formula: 'Alan = √[s(s-a)(s-b)(s-c)]', description: 's = (a+b+c)/2 yarıçevre', example: '3-4-5 üçgeni, s=6 → √[6×3×2×1]=√36=6', category: 'Üçgenler' },
        ],
        examples: [
          { id: 'e20', question: 'Dik kenarları 6 cm ve 8 cm olan dik üçgenin hipotenüsü kaç cm dir?', solution: 'a² = 6² + 8² = 36 + 64 = 100 → a = 10 cm', hint: 'Pisagor teoremi: a²=b²+c²', difficulty: 'easy', examType: 'DGS' },
          { id: 'e21', question: 'Kenar uzunluğu 6 cm olan eşkenar üçgenin alanı kaç cm² dir?', solution: 'Alan = 6² × √3 / 4 = 36√3 / 4 = 9√3 cm²', hint: 'Eşkenar üçgen alan formülü: a²√3/4', difficulty: 'medium', examType: 'ALES' },
        ]
      },
      {
        id: 'dortgenler',
        name: 'Dörtgenler',
        examFrequency: 'high',
        content: `Dörtgen Özellikleri:
• İç açılar toplamı: 360°
• Dış açılar toplamı: 360°

Paralelkenar:
• Karşılıklı kenarlar paralel ve eşit
• Karşılıklı açılar eşit
• Komşu açılar bütünler (180°)
• Köşegenler orta noktada kesişir
• Alan = taban × yükseklik

Dikdörtgen:
• Tüm açıları 90°
• Karşılıklı kenarlar eşit
• Köşegenler eşit
• Alan = kısa kenar × uzun kenar
• Çevre = 2(a+b)

Kare:
• Tüm kenarlar eşit, tüm açılar 90°
• Alan = a²
• Köşegen = a√2
• Çevre = 4a

Eşkenar Dörtgen (Baklava):
• Tüm kenarlar eşit
• Karşılıklı açılar eşit
• Köşegenler dik kesişir
• Alan = (e₁ × e₂) / 2

Yamuk:
• İki kenarı paralel (alt ve üst taban)
• Alan = (a+c) × h / 2

Sıradan Dörtgende:
• Alan = (e₁ × e₂ × sinθ) / 2 (θ: köşegenler arası açı)`,
        formulas: [
          { id: 'f40', name: 'Kare Alan', formula: 'Alan = a²', description: 'Kenar uzunluğu a olan kare', example: 'Kenar 5 ise Alan = 25', category: 'Dörtgenler' },
          { id: 'f41', name: 'Dikdörtgen Alan', formula: 'Alan = a × b', description: 'Kenarları a ve b olan dikdörtgen', example: '4×6 dikdörtgen → Alan = 24', category: 'Dörtgenler' },
          { id: 'f42', name: 'Paralelkenar Alan', formula: 'Alan = taban × yükseklik', description: 'Taban ve yükseklik ile paralelkenar alanı', example: 'Taban 8, yükseklik 5 → Alan = 40', category: 'Dörtgenler' },
          { id: 'f43', name: 'Eşkenar Dörtgen Alan', formula: 'Alan = (e₁ × e₂) / 2', description: 'Köşegenlerin çarpımının yarısı', example: 'e₁=6, e₂=8 → Alan = (6×8)/2 = 24', category: 'Dörtgenler' },
          { id: 'f44', name: 'Yamuk Alan', formula: 'Alan = (a + c) × h / 2', description: 'Tabanlar a ve c, yükseklik h', example: 'a=10, c=6, h=4 → Alan = (16×4)/2 = 32', category: 'Dörtgenler' },
        ],
        examples: [
          { id: 'e22', question: 'Köşegenleri 10 cm ve 12 cm olan eşkenar dörtgenin alanı kaç cm² dir?', solution: 'Alan = (10 × 12) / 2 = 60 cm²', hint: 'Eşkenar dörtgen alanı = köşegenler çarpımı / 2', difficulty: 'easy', examType: 'KPSS' },
          { id: 'e23', question: 'Alt tabanı 12 cm, üst tabanı 8 cm, yüksekliği 6 cm olan yamuğun alanı kaç cm² dir?', solution: 'Alan = (12+8) × 6 / 2 = 20 × 3 = 60 cm²', hint: 'Yamuk alanı = (alt+üst) × h / 2', difficulty: 'easy', examType: 'DGS' },
        ]
      },
      {
        id: 'cember-daire',
        name: 'Çember ve Daire',
        examFrequency: 'medium',
        content: `Çember: Merkeze eşit uzaklıktaki noktaların geometrik yeri
Daire: Çember ve iç bölgesi

Temel Elemanlar:
• Yarıçap: r
• Çap: R = 2r
• Çevre: C = 2πr

Dairenin Alanı: A = πr²

Çemberin Uzunluğu: C = 2πr = πD

Daire Dilimi:
• Alan = (πr² × α) / 360° (α: merkez açı)
• Yay uzunluğu = (2πr × α) / 360°

Çembersel Dilim (Segment):
• Alan = Daire dilimi alanı - Üçgen alanı

Teğet Özellikleri:
• Teğet, çembere bir noktada değer
• Teğetin yarıçapa uzaklığı = r
• Dıştan çizilen teğet parçaları eşittir

Kiriş Özellikleri:
• Kiriş, çemberi iki noktada keser
• Merkeze uzak kiriş daha kısadır
• Kirişlerin kesişiminde: |PA|×|PB| = |PC|×|PD|`,
        formulas: [
          { id: 'f45', name: 'Daire Alan', formula: 'A = πr²', description: 'Yarıçapı r olan dairenin alanı', example: 'r=3 → A = 9π', category: 'Çember-Daire' },
          { id: 'f46', name: 'Çember Çevre', formula: 'C = 2πr', description: 'Yarıçapı r olan çemberin uzunluğu', example: 'r=5 → C = 10π', category: 'Çember-Daire' },
          { id: 'f47', name: 'Daire Dilimi Alan', formula: 'A = (πr² × α) / 360°', description: 'Merkez açısı α olan daire dilimi', example: 'r=6, α=60° → A = (36π×60)/360 = 6π', category: 'Çember-Daire' },
          { id: 'f48', name: 'Yay Uzunluğu', formula: 'L = (2πr × α) / 360°', description: 'Merkez açısı α olan yay', example: 'r=6, α=90° → L = (12π×90)/360 = 3π', category: 'Çember-Daire' },
          { id: 'f49', name: 'Kiriş Kesim', formula: '|PA| × |PB| = |PC| × |PD|', description: 'İki kirişin kesişiminde güç kuralı', example: 'PA=4, PB=9, PC=6 ise PD = (4×9)/6 = 6', category: 'Çember-Daire' },
        ],
        examples: [
          { id: 'e24', question: 'Yarıçapı 7 cm olan dairenin alanı kaç cm² dir?', solution: 'A = π × 7² = 49π cm²', hint: 'Daire alanı = πr²', difficulty: 'easy', examType: 'KPSS' },
          { id: 'e25', question: 'Yarıçapı 12 cm olan çemberde 60° lik daire diliminin alanı kaç cm² dir?', solution: 'A = (π × 144 × 60) / 360 = 144π/6 = 24π cm²', hint: 'Daire dilimi alanı = (πr²×α)/360', difficulty: 'medium', examType: 'ALES' },
        ]
      },
      {
        id: 'analitik-geometri',
        name: 'Analitik Geometri',
        examFrequency: 'high',
        content: `Koordinat Düzlemi: x (apsis) ve y (ordinat) eksenleri

İki Nokta Arası Uzaklık:
|AB| = √[(x₂-x₁)² + (y₂-y₁)²]

Orta Nokta: M = ((x₁+x₂)/2, (y₁+y₂)/2)

Doğrunun Eğimi: m = (y₂-y₁) / (x₂-x₁) = tan(α)

Doğru Denklemleri:
• Bilinen nokta ve eğim: y - y₁ = m(x - x₁)
• İki noktadan geçen: (y-y₁)/(x-x₁) = (y₂-y₁)/(x₂-x₁)
• Eğim-kesen form: y = mx + n
• Kesenler form: x/a + y/b = 1

Paralel Doğrular: m₁ = m₂
Dik Doğrular: m₁ × m₂ = -1

Bir Noktanın Doğruya Uzaklığı:
d = |ax₀ + by₀ + c| / √(a² + b²)

Doğruların Kesişimi: Denklem sistemini çöz

Çemberin Analitik Denklemi:
• Merkez (a,b), yarıçap r: (x-a)² + (y-b)² = r²
• Genel denklem: x² + y² + Dx + Ey + F = 0

Parabol: y = ax² + bx + c
• Tepe noktası: x = -b/2a
• Diskriminant: Δ = b² - 4ac`,
        formulas: [
          { id: 'f50', name: 'İki Nokta Arası Mesafe', formula: '|AB| = √[(x₂-x₁)² + (y₂-y₁)²]', description: 'A(x₁,y₁) ve B(x₂,y₂) noktaları arası', example: 'A(1,2), B(4,6) → √[(3)²+(4)²] = √25 = 5', category: 'Analitik' },
          { id: 'f51', name: 'Orta Nokta', formula: 'M = ((x₁+x₂)/2, (y₁+y₂)/2)', description: 'AB nin orta noktası', example: 'A(2,4), B(6,8) → M(4,6)', category: 'Analitik' },
          { id: 'f52', name: 'Doğru Eğimi', formula: 'm = (y₂-y₁)/(x₂-x₁) = tan(α)', description: 'Doğrunun x-ekseniyle yaptığı açının tanjantı', example: 'A(1,2), B(3,8) → m = (8-2)/(3-1) = 3', category: 'Analitik' },
          { id: 'f53', name: 'Paralellik', formula: 'm₁ = m₂', description: 'Paralel doğruların eğimleri eşit', example: 'y=2x+3 ve y=2x-1 paraleldir (eğim=2)', category: 'Analitik' },
          { id: 'f54', name: 'Diklik', formula: 'm₁ × m₂ = -1', description: 'Dik doğruların eğimleri çarpımı', example: 'm₁=2 ise dik doğrunun eğimi m₂=-1/2', category: 'Analitik' },
          { id: 'f55', name: 'Noktanın Doğruya Uzaklığı', formula: 'd = |ax₀+by₀+c| / √(a²+b²)', description: '(x₀,y₀) noktasının ax+by+c=0 doğrusuna uzaklığı', example: '(1,2) noktasının 3x+4y-5=0 uzaklığı = |3+8-5|/5 = 6/5', category: 'Analitik' },
        ],
        examples: [
          { id: 'e26', question: 'A(3,4) ve B(7,10) noktaları arası uzaklık kaçtır?', solution: '|AB| = √[(7-3)²+(10-4)²] = √[16+36] = √52 = 2√13', hint: 'Mesafe formülü: √[(x₂-x₁)²+(y₂-y₁)²]', difficulty: 'easy', examType: 'DGS' },
          { id: 'e27', question: '2x + 3y - 6 = 0 doğrusunun x-kesen noktası kaçtır?', solution: 'y=0 için: 2x = 6 → x = 3 → (3,0)', hint: 'x-kesen: y=0 koy, y-kesen: x=0 koy', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'uzay-geometri',
        name: 'Uzay Geometri',
        examFrequency: 'low',
        content: `3 Boyutlu Koordinatlar: (x, y, z)

İki Nokta Arası Uzaklık:
|AB| = √[(x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²]

Orta Nokta: M = ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2)

Silindir:
• Hacim = πr²h
• Yan alan = 2πrh
• Toplam alan = 2πr(r+h)

Koni:
• Hacim = (πr²h) / 3
• Yan alan = πra (a: ana doğru)
• a² = r² + h²

Küre:
• Hacim = (4/3)πr³
• Alan = 4πr²

Prizma:
• Hacim = Taban alanı × Yükseklik
• Alan = 2 × Taban alanı + Yanal alan

Piramit:
• Hacim = (Taban alanı × h) / 3`,
        formulas: [
          { id: 'f56', name: 'Silindir Hacim', formula: 'V = πr²h', description: 'Yarıçapı r, yüksekliği h olan silindir', example: 'r=3, h=5 → V = 45π', category: 'Uzay' },
          { id: 'f57', name: 'Koni Hacim', formula: 'V = (πr²h) / 3', description: 'Yarıçapı r, yüksekliği h olan koni', example: 'r=3, h=4 → V = (9π×4)/3 = 12π', category: 'Uzay' },
          { id: 'f58', name: 'Küre Hacim', formula: 'V = (4/3)πr³', description: 'Yarıçapı r olan kürenin hacmi', example: 'r=3 → V = (4/3)π×27 = 36π', category: 'Uzay' },
          { id: 'f59', name: 'Küre Alan', formula: 'A = 4πr²', description: 'Yarıçapı r olan kürenin yüzey alanı', example: 'r=3 → A = 4π×9 = 36π', category: 'Uzay' },
        ],
        examples: [
          { id: 'e28', question: 'Yarıçapı 4 cm, yüksekliği 9 cm olan silindirin hacmi kaç cm³ tür?', solution: 'V = π × 16 × 9 = 144π cm³', hint: 'Silindir hacmi = πr²h', difficulty: 'easy', examType: 'ALES' },
        ]
      },
    ]
  },
  {
    id: 'turkce',
    name: 'Türkçe',
    icon: 'BookOpen',
    color: 'bg-red-500',
    examTypes: ['DGS', 'ALES', 'KPSS', 'YKS'],
    topics: [
      {
        id: 'sozcuk-anlam',
        name: 'Sözcükte Anlam',
        examFrequency: 'high',
        content: `Sözcük: Anlam taşıyan, anlamlı en küçük dil birimi.

Anlam Ögeleri:
• Gerçek (Sözlük) Anlam: Sözcüğün kelime anlamındaki asıl anlamı
• Mecaz Anlam: Gerçek anlamından farklı kullanım
• Terim Anlam: Bilim, sanat, spor gibi alanlardaki özel anlam

Mecaz Türleri:
• Tıpkı Mecaz (Benzetme): "Yüzü güneş gibi parlıyor"
• Metoniomi (İlişkilendirme): "Saraydan emir geldi" (padişah yerine)
• Teşhis (Kişileştirme): "Doğa ana bağrında besler bizi"
• İroni (Edebi Terslik): "Ne güzel iş yaptın ha!"

Sözcüklerin Kullanımı:
• Eş Anlamlı (Sınom): Anlamca aynı (güzel - hoş)
• Zıt Anlamlı (Antonim): Anlamca zıt (ağır - hafif)
• Yan Anlamlı: Birden fazla anlam taşıyan (baş: vücut üyesi / grup lideri)

Cümlede Anlam:
• Sözcüğün cümle içindeki kullanımına göre anlamı değişebilir
• Bağlam, sözcüğün anlamını belirler`,
        formulas: [],
        examples: [
          { id: 'e29', question: 'Aşağıdaki cümlelerin hangisinde mecaz anlamlı sözcük kullanılmıştır?\nA) Gökyüzü masmavi.\nB) Kale duvarları yıkılmış.\nC) Yüreği dağlandı.\nD) Çocuk bahçede oynuyor.', solution: 'C) Yüreği dağlandı - Burada "dağlanmak" sözcüğü gerçek anlamında değil, mecaz anlamında (çok üzülmek) kullanılmıştır.', hint: 'Mecaz anlam, sözcüğün gerçek anlamından farklı kullanımıdır', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'cümle-anlam',
        name: 'Cümlede Anlam',
        examFrequency: 'high',
        content: `Cümle: Bir düşünceyi, duyguyu, isteği, haberi tam olarak ifade eden söz grubu.

Cümle Türleri (Anlamlarına Göre):
• Bildirme Cümlesi: Bilgi verir ("Saat 10'da buluşalım.")
• Soru Cümlesi: Soru sorar ("Bugün hava nasıl?")
• İstek Cümlesi: Rica, emir, tavsiye ("Lütfen kapıyı kapat.")
• Duygu/Coşku Cümlesi: Sevinç, üzüntü, şaşkınlık ("Ne güzel bir gün!")

Cümle Türleri (Yapısına Göre):
• Basit Cümle: Tek yüklemli
• Birleşik Cümle: Bağlaçla bağlanmış iki basit cümle
• Sıralı Cümle: Virgülle ayrılmış, aynı özneyi paylaşan

Cümlede Anlam Bütünlüğü:
• Cümlenin tamamlayıcı ögeleri olmalı
• Özne + Yüklem temel yapısı
• Cümledeki sözcükler mantıklı sıralanmalı`,
        formulas: [],
        examples: [
          { id: 'e30', question: 'Aşağıdaki cümlelerin hangisi istek cümlesidir?\nA) Kapıyı açtı.\nB) Kapıyı açar mısın?\nC) Ne güzel bir gün!\nD) Saat kaç?', solution: 'B) Kapıyı açar mısın? - Rica/istek bildiren soru cümlesidir.', hint: 'İstek cümeleri rica, emir, öneri, tavsiye bildirir', difficulty: 'easy', examType: 'DGS' },
        ]
      },
      {
        id: 'paragraf',
        name: 'Paragraf',
        examFrequency: 'high',
        content: `Paragraf: Bir düşünceyi, konuyu anlatan cümleler topluluğu.

Paragrafın Özellikleri:
• Bir giriş cümlesi (ana düşünce)
• Geliştirme cümleleri (yardımcı düşünceler)
• Sonuç/Geçiş cümlesi

Paragraf Çeşitleri:
• Konu Cümlesi ile Giriş: İlk cümle ana fikri belirtir
• Sonuç Cümlesi ile Bitiş: Son cümle ana fikri özetler
• Soru-Yanıt: Paragraf bir soruyla başlar
• Tanım: Bir kavram tanıtılır
• Karşılaştırma: İki şey karşılaştırılır

Ana Düşünceyi Bulma:
• Genellikle ilk veya son cümlede
• Tüm cümleler desteklediği ana fikir
• "Yazarın asıl anlatmak istediği..." sorularında

Yardımcı Düşünce: Ana düşünceyi destekleyen, açıklayan cümleler

Paragrafta Akış:
• Nedensellik: "çünkü, neden, dolayısıyla"
• Karşıtlık: "ama, fakat, ancak, buna karşın"
• Sıralama: "önce, sonra, sonunda, ilk olarak"
• Örnekleme: "örneğin, mesela, gibi"`,
        formulas: [],
        examples: [
          { id: 'e31', question: 'Bir paragrafta "ancak, fakat, ama" bağlaçları görülüyorsa bu paragraf hangi türdedir?\nA) Nedensellik\nB) Karşıtlık\nC) Sıralama\nD) Örnekleme', solution: 'B) Karşıtlık - Bu bağlaçlar zıtlık/karşıtlık bildirir.', hint: 'Karşıtlık bağlaçları: ama, fakat, ancak, halbuki, buna karşın', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'yazim-kurallari',
        name: 'Yazım Kuralları',
        examFrequency: 'high',
        content: `Büyük Harf Kuralları:
• Cümle başı her zaman büyük
• Özel isimler: Mehmet, İstanbul, Türkiye
• Takvim ayları, günleri: Ocak, Pazartesi
• Millet, ulus isimleri: Türk, Kürt
• Dini ve milli bayramlar: Ramazan, Cumhuriyet Bayramı
• Lakaplar: Fatih (Sultan Mehmet)
• Soru ve ünlem cümlelerindeki özel isimler
• Tarih dönemleri: Osmanlı, Cumhuriyet
• Kurum, kuruluş adları: Türk Dil Kurumu

Kısaltmalar:
• Ünvanlarda nokta: Dr., Prof., Müh.
• Kısaltmalarda büyük harf: TDK, TBMM, NATO

Yazımı Karıştırılan Sözcükler:
• herbir ≠ her bir
• hiçbir ≠ hiç bir
• ancak = fakat
• birçok, birçoğu, birkaç (bitişik)
• ara sıra, ardı sıra (ayrı)

İmla Kuralları:
• Ünlü uyumuna uyma
• Sessiz benzeşmesi
• Sessiz yumuşaması (p→b, ç→c, t→d, k→ğ)`,
        formulas: [],
        examples: [
          { id: 'e32', question: 'Aşağıdakilerden hangisi doğru yazılmıştır?\nA) her hangi\nB) hiç bir\nC) bir çok\nD) birçoğu', solution: 'D) birçoğu - "Birçoğu" bitişik yazılır. Diğerleri yanlış: herhangi (bitişik), hiçbir (bitişik), birçok (bitişik)', hint: 'Bir- önekiyle oluşan kelimeler genellikle bitişik yazılır', difficulty: 'medium', examType: 'DGS' },
        ]
      },
      {
        id: 'sozcuk-türleri',
        name: 'Sözcük Türleri',
        examFrequency: 'medium',
        content: `İsim (Ad): Varlıkların adı (kitap, masa, Ali, İstanbul)
• Özel isim: Tek varlığın adı
• Cins isim: Aynı türden çok varlığın adı
• Sayılabilen / Sayılamayan
• Somut / Soyut

Sıfat (Adıl): İsimlerin niteliği, durumu, sayısı
• Niteleme sıfatı: güzel, büyük, mavi
• İşaret sıfatı: bu, şu, o, öteki
• Sayı sıfatı: bir, iki, üç / birkaç, herhangi
• Belgisiz sıfatı: bazı, birçok, her, hiçbir
• Soru sıfatı: hangi, ne, kaçıncı
• Üleştirme sıfatı: her, bütün, tüm

Zamir (Adıl): İsimlerin yerini tutan
• Kişi zamirleri: ben, sen, o, biz, siz, onlar
• İşaret zamirleri: bu, şu, o
• Belirsiz zamirler: biri, kimse, hiçbiri, bazıları
• Soru zamirleri: kim, ne, hangisi

Fiil (Eylem): Varlıkların iş, oluş, hareket bildiren sözcüğü
• Kip (Zaman): -dı, -miş, -sa, -acak
• Şahıs: -ım, -sın, -ız, -siniz, -ler
• Olumlu/Olumsuz: -ma/-me
• Edilgen: -il, -in, -n

Zarf (Belirtme): Fiilin durumunu, şeklini, zamanını, yerini belirten
• Zaman zarfı: dün, bugün, şimdi, sonra
• Yer yön zarfı: burada, ileride, yukarıda
• Şekil zarfı: güzelce, hızla, yavaşça
• Derece zarfı: çok, daha, en, az
• Soru zarfı: nasıl, ne zaman, neden

Bağlaç: Cümleleri veya sözcükleri bağlayan
• Bağlaç: ve, ile, ama, çünkü, ki, de, değil
• Edat: -e, -de, -den, ile, için, gibi, kadar, göre
• Ünlem: ne, ya, haydi, bravo, yazık`,
        formulas: [],
        examples: [
          { id: 'e33', question: '"Bugün hava çok güzel." cümlesinde kaç tane sıfat vardır?\nA) 1\nB) 2\nC) 3\nD) 4', solution: 'B) 2 - "bu" (işaret sıfatı) ve "güzel" (niteleme sıfatı). "Çok" zarf, "gün" isim, "hava" isimdir.', hint: 'Sıfatlar isimlerin niteliğini, durumunu belirtir', difficulty: 'medium', examType: 'KPSS' },
        ]
      },
    ]
  },
  {
    id: 'tarih',
    name: 'Tarih',
    icon: 'Landmark',
    color: 'bg-amber-600',
    examTypes: ['KPSS', 'YKS', 'ALES'],
    topics: [
      {
        id: 'osmanli-tarihi',
        name: 'Osmanlı Tarihi',
        examFrequency: 'high',
        content: `Osmanlı Devleti Kuruluş ve Yükselme Dönemi (1299-1600):
• 1299: Osman Gazi tarafından kuruldu
• 1326: Bursa fethedildi (ilk başkent)
• 1361: Edirne fethedildi
• 1453: İstanbul un fethi (Fatih Sultan Mehmet)
• 1514: Çaldıran Savaşı (Yavuz Sultan Selim)
• 1517: Memlüklerin yıkılması, İslam dünyasının liderliği
• 1529: İlk Viyana Kuşatması (Kanuni)

Osmanlıda Klasik Çağ (1600-1699):
• 1606: Zitvatorok Antlaşması (Avusturya ile eşit koşullarda)
• 1683: İkinci Viyana Kuşatması (başarısız)
• 1699: Karlofça Antlaşması (ilk büyük toprak kaybı)

Osmanlıda Gerileme Dönemi (1699-1792):
• 1774: Küçük Kaynarca Antlaşması (Kırım'ın bağımsızlığı)

Islahat ve Modernleşme (1789-1908):
• 1839: Gülhane Hatt-ı Hümayunu (Tanzimat Fermanı)
• 1856: Islahat Fermanı
• 1876: Kanun-i Esasi (ilk anayasa)
• 1908: II. Meşrutiyet'in ilanı

Osmanlıda Eğitim:
• Medrese: İslami eğitim
• Sıbyan Mektebi: İlk eğitim
• Enderun: Saray eğitimi
• Tanzimatla birlikte modern okullar (Rüştiye, İdadî)`,
        formulas: [],
        examples: [
          { id: 'e34', question: 'Osmanlı Devleti nin ilk başkenti hangisidir?\nA) İstanbul\nB) Edirne\nC) Bursa\nD) Bilecik', solution: 'C) Bursa - 1326 da fethedilmiş ve ilk başkent olmuştur.', hint: 'Osman Gazi döneminde Bursa fethedildi ve başkent yapıldı', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'türkiye-tarihi',
        name: 'Türkiye Tarihi',
        examFrequency: 'high',
        content: `Kurtuluş Savaşı (1919-1922):
• 19 Mayıs 1919: Mustafa Kemal in Samsun a çıkışı
• 23 Temmuz 1919: Erzurum Kongresi
• 4 Eylül 1919: Sivas Kongresi
• 23 Nisan 1920: TBMM nin açılması
• 1 Kasım 1922: Saltanatın kaldırılması
• 29 Ekim 1923: Cumhuriyetin ilanı

Atatürk İnkılapları:
• Siyasi İnkılaplar:
  - Saltanatın kaldırılması (1922)
  - Cumhuriyetin ilanı (1923)
  - Halifeliğin kaldırılması (1924)
  - Kadınlara seçme-seçilme hakkı (1934)

• Hukuk İnkılapları:
  - Tevhid-i Tedrisat Kanunu (1924)
  - Medeni Kanun (1926)
  - Anayasa (1924)

• Sosyal İnkılaplar:
  - Şapka Kanunu (1925)
  - Tekke ve zaviyelerin kapatılması (1925)
  - Soyadı Kanunu (1934)
  - Kadınlara seçme-seçilme hakkı (1934)

• Ekonomik İnkılaplar:
  - İzmir İktisat Kongresi (1923)
  - Devletçilik politikası
  - Sanayi planları

Atatürk İlkeleri:
1. Cumhuriyetçilik
2. Milliyetçilik
3. Halkçılık
4. Laiklik
5. Devletçilik
6. İnkılapçılık (Devrimcilik)`,
        formulas: [],
        examples: [
          { id: 'e35', question: 'Hangi olay Türkiye Cumhuriyeti nin kuruluşunu simgeler?\nA) Saltanatın kaldırılması\nB) Cumhuriyetin ilanı\nC) Halifeliğin kaldırılması\nD) Anayasanın kabulü', solution: 'B) Cumhuriyetin ilanı - 29 Ekim 1923 tarihinde ilan edilmiştir.', hint: '29 Ekim 1923 tarihini hatırla', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
    ]
  },
  {
    id: 'cografya',
    name: 'Coğrafya',
    icon: 'Globe',
    color: 'bg-emerald-600',
    examTypes: ['KPSS', 'YKS', 'ALES'],
    topics: [
      {
        id: 'turkiye-cografya',
        name: 'Türkiye Coğrafyası',
        examFrequency: 'high',
        content: `Türkiye'nin Konumu:
• 36°-42° Kuzey enlemleri, 26°-45° Doğu boylamları
• Asya, Avrupa ve Afrika kıtalarının kesişim noktası
• Üç tarafı denizlerle çevrili

Karalar ve Denizler:
• Kuzey: Karadeniz
• Batı: Ege Denizi
• Güney: Akdeniz
• Marmara Denizi (iç deniz)
• Çanakkale ve İstanbul boğazları

Dağlar:
• Kuzey Anadolu Dağları (KAF/Küçük Kafkasya)
• Toros Dağları (Akdeniz bölgesi)
• Amanos Dağları
• Kaçkar Dağları (en yüksek: 3937 m)

Platolar:
• Anadolu Platosu (İç Anadolu)
• Doğu Anadolu Platosu
• Erzurum-Kars Platosu
• Güneydoğu Anadolu Platosu

Ovalar:
• Konya Ovası (en büyük)
• Çukurova (Adana)
• Bafra-Samsun
• Çukurova

Akarsular:
• Fırat ve Dicle (Mezopotamya)
• Kızılırmak (en uzun: 1355 km)
• Sakarya
• Yeşilırmak
• Büyük Menderes

İklim:
• Marmara: Geçiş iklimi
• Ege: Akdeniz iklimi
• Akdeniz: Akdeniz iklimi (sıcak ve kurak yaz)
• İç Anadolu: Karasal iklim (kıtasal)
• Karadeniz: Karadeniz iklimi (yağışlı, nemli)
• Doğu Anadolu: Karasal (sert kışlar)
• Güneydoğu Anadolu: Karasal ve Akdeniz etkisi

Bitki Örtüsü:
• Karadeniz: Orman (kayın, gürgen, meşe)
• Akdeniz: Makilik (çam, zeytin)
• İç Anadolu: Bozkır
• Doğu Anadolu: Alpin çayır, orman
• Güneydoğu Anadolu: Step`,
        formulas: [],
        examples: [
          { id: 'e36', question: 'Türkiye nin en uzun akarsuyu hangisidir?\nA) Fırat\nB) Dicle\nC) Kızılırmak\nD) Sakarya', solution: 'C) Kızılırmak - 1355 km ile Türkiye nin en uzun akarsuyudur.', hint: 'Kızılırmak İç Anadolu dan doğarak Karadeniz e dökülür', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
    ]
  },
  {
    id: 'vatandaslik',
    name: 'Vatandaşlık',
    icon: 'Shield',
    color: 'bg-indigo-600',
    examTypes: ['KPSS'],
    topics: [
      {
        id: 'anayasa',
        name: 'Anayasa ve Yönetim',
        examFrequency: 'high',
        content: `Türkiye Cumhuriyeti Anayasası:
• 1982 Anayasası yürürlükte
• Laik, demokratik, sosyal bir hukuk devleti
• Egemenlik kayıtsız şartsız milletindir
• Güçler ayrılığı ilkesi (Yasama, Yürütme, Yargı)

Yasama Gücü: Türkiye Büyük Millet Meclisi (TBMM)
• 600 milletvekili
• 5 yılda bir seçim
• Yasama yetkisi TBMM'ye aittir

Yürütme Gücü: Cumhurbaşkanı ve Bakanlar Kurulu
• Cumhurbaşkanı: Devletin başı, 5 yıl seçimle
• Bakanlar Kurulu: Cumhurbaşkanı tarafından atanır

Yargı Gücü: Bağımsız mahkemeler
• Anayasa Mahkemesi
• Yargıtay
• Danıştay
• Bölge Adliye Mahkemeleri
• Asliye ve Sulh Mahkemeleri

Temel Hak ve Özgürlükler:
• Yaşama hakkı (maddi ve manevi varlığın korunması)
• Kişi hürriyeti ve güvenliği
• Eşitlik (kanun önünde eşitlik)
• Din ve vicdan özgürlüğü
• Düşünce ve kanaat hürriyeti
• Örgütlenme özgürlüğü
• Eğitim hakkı
• Çalışma hakkı
• Sosyal güvenlik hakkı

Seçme ve Seçilme Hakkı:
• 18 yaşını doldurmuş her Türk vatandaşı seçmen
• Milletvekili olmak için 18 yaşını doldurmuş olma
• Cumhurbaşkanı adayı olmak için 40 yaşını doldurmuş olma`,
        formulas: [],
        examples: [
          { id: 'e37', question: 'Türkiye Cumhuriyeti nde yasama gücü kime aittir?\nA) Cumhurbaşkanı\nB) TBMM\nC) Bakanlar Kurulu\nD) Anayasa Mahkemesi', solution: 'B) TBMM - Anayasa ya göre yasama yetkisi Türkiye Büyük Millet Meclisi ne aittir.', hint: 'TBMM = Türkiye Büyük Millet Meclisi, yasama organıdır', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
    ]
  },
  {
    id: 'egitim-bilimleri',
    name: 'Eğitim Bilimleri',
    icon: 'GraduationCap',
    color: 'bg-purple-600',
    examTypes: ['KPSS'],
    topics: [
      {
        id: 'ogretim-ilke-yontem',
        name: 'Öğretim İlke ve Yöntemleri',
        examFrequency: 'high',
        content: `Öğretim İlkeleri:
• Bilimsellik: Bilimsel yöntemle öğretim
• Planlılık ve Programlılık: Hedefe uygun plan
• Basitten Karmaşığa: Kolaydan zora
• Bilinenden Bilinmeyene: Önceki bilgiyi kullanma
• Bütünlük: Konuların ilişkili işlenmesi
• Aktif Katılım: Öğrencinin etkin olması
• Süreklilik: Tekrar ve pekiştirme
• Bireysel Farklılıklar: Her öğrenciye göre
• Yararlılık: Günlük hayatla bağlantı
• Ekonomiklik: Zaman ve kaynak kullanımı

Öğretim Yöntemleri:
• Anlatım Yöntemi: Öğretmen merkezli, sözlü anlatım
• Soru-Cevap: Diyalog, etkileşim
• Tartışma: Grup halinde konuşma
• Gösterip Yaptırma: Model üzerinde gösterme
• Problem Çözme: Problem durumu üzerinden öğrenme
• Buluş Yoluyla Öğretim: Öğrencinin kendi keşfi
• İş Birlikli Öğrenme: Grup çalışması
• Projeye Dayalı Öğrenme: Proje üzerinden
• Beyin Fırtınası: Fikir üretme
• Altı Şapkalı Düşünme: Farklı bakış açıları
• Simülasyon: Gerçek hayat taklidi
• Drama: Rol alma

Öğretim Teknikleri:
• Beyin fırtınası
• Kümeleme (Kümek haritası)
• Kavram haritaları
• Soru-cevap
• Alıştırma ve tekrar
• Örnek olay
• Alan gezisi`,
        formulas: [],
        examples: [
          { id: 'e38', question: 'Öğrencilerin bir problem durumunu kendilerinin çözerek öğrendiği yöntem hangisidir?\nA) Anlatım\nB) Problem Çözme\nC) Drama\nD) Beyin Fırtınası', solution: 'B) Problem Çözme - Öğrenciler problemi analiz eder, çözüm yolları bulur ve uygular.', hint: 'Problem çözme yönteminde öğrenci aktif olarak problemle uğraşır', difficulty: 'medium', examType: 'KPSS' },
        ]
      },
      {
        id: 'gelisim-psikolojisi',
        name: 'Gelişim Psikolojisi',
        examFrequency: 'high',
        content: `Piaget'nin Bilişsel Gelişim Evreleri:
1. Duyusal-Hareket Dönemi (0-2 yaş):
   - Nesne devamlılığı kazanma
   - Amaca yönelik davranış

2. İşlem Öncesi Dönem (2-7 yaş):
   - Sembolik düşünme
   - Egosantrizm (kendi bakış açısı)
   - Merkeziyetçilik (tek özelliğe odaklanma)

3. Somut İşlemler Dönemi (7-11 yaş):
   - Mantıksal düşünme
   - Sınıflandırma, serileme
   - Korunum kavramı (miktar değişmez)

4. Soyut İşlemler Dönemi (11+ yaş):
   - Soyut düşünme
   - Hipotez kurma ve test etme
   - Dedüktif ve endüktif akıl yürütme

Erikson'un Psikososyal Gelişim Evreleri:
1. Güven-Güvensizlik (0-1): Güven duygusu
2. Özerklik-Utanç (1-3): Bağımsızlık
3. Girişkenlik-Suçluluk (3-6): Keşif ve girişim
4. Çalışkanlık-Aşağılık (6-12): Başarma duygusu
5. Kimlik-Kimlik Karmaşası (12-18): Kimlik arayışı
6. Yakınlık-Yalıtılmışlık (18-40): İlişki kurma
7. Üretkenlik-Durgunluk (40-65): Aile ve iş kurma
8. Bütünlük-Umutsuzluk (65+): Yaşamı değerlendirme

Kohlberg'in Ahlaki Gelişim Evreleri:
1. Öncesel Evre (4-10 yaş): Ceza-korku odaklı
2. Geleneksel Evre (10-13 yaş): Kurallara uyma, onay arama
3. Özerk Evre (13+ yaş): Sosyal sözleşme, evrensel ilkeler`,
        formulas: [],
        examples: [
          { id: 'e39', question: 'Piaget ye göre 8 yaşındaki bir çocuk hangi evrededir?\nA) Duyusal-Hareket\nB) İşlem Öncesi\nC) Somut İşlemler\nD) Soyut İşlemler', solution: 'C) Somut İşlemler - 7-11 yaş arası somut işlemler dönemidir. Bu dönemde çocuk somut nesnelerle mantıksal düşünebilir.', hint: 'Somut İşlemler: 7-11 yaş, somut nesneler üzerinde mantıksal işlemler', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'ogrenme-psikolojisi',
        name: 'Öğrenme Psikolojisi',
        examFrequency: 'high',
        content: `Öğrenme Türleri:
• Klasik Koşullanma: Pavlov (Pavlov'un köpeği)
  - Koşulsuz uyaran → Koşulsuz yanıt
  - Şartsız → Şartlı uyaran ve yanıt

• Enstrümantal (Aletli) Koşullanma: Skinner
  - Davranışın sonuçları öğrenmeyi etkiler
  - Olumlu pekiştireç: Davranışı artırır
  - Olumsuz pekiştireç: Davranışı azaltır

• Sosyal (Gözlem Yoluyla) Öğrenme: Bandura
  - Model alma, taklit etme
  - Dikkat, tutma, yeniden üretme, güdülenme

• Bilişsel Öğrenme: Kohler, Tolman
  - Anlama, kavrama, öngörü
  - Bilişsel haritalar

Unutma Eğrisi (Ebbinghaus):
• Öğrenmeden hemen sonra çok hızlı unutma
• Zamanla unutma hızı azalır
• Tekrarlar unutmazı önler

Yayılma (Transfer):
• Pozitif transfer: Bir öğrenme diğerine olumlu etki
• Negatif transfer: Bir öğrenme diğerine olumsuz etki
• Sıfır transfer: Etki yok

Öğrenme Stratejileri:
• Tekrar ve pekiştirme
• Organize etme (kavram haritaları)
• Elaborasyon (yeni bilgiyi eskiyle bağlama)
• Özetleme
• Not alma stratejileri (Cornell, harita, şema)`,
        formulas: [],
        examples: [
          { id: 'e40', question: 'Bir öğrencinin öğretmenini gözlemleyerek problem çözmeyi öğrenmesi hangi öğrenme türüne örnektir?\nA) Klasik Koşullanma\nB) Enstrümantal Koşullanma\nC) Sosyal Öğrenme\nD) Bilişsel Öğrenme', solution: 'C) Sosyal Öğrenme - Bandura ya göre gözlem ve model alma yoluyla öğrenmedir.', hint: 'Bandura sosyal öğrenme kuramı: Model alma, taklit, gözlem', difficulty: 'medium', examType: 'KPSS' },
        ]
      },
      {
        id: 'rehberlik-psikoloji',
        name: 'Rehberlik ve Özel Eğitim',
        examFrequency: 'high',
        content: `Rehberlik Hizmetleri:
• Bireyi Tanıma: İlgi, yetenek, kişilik, akademik durum
• Mesleki Rehberlik: Kariyer planlama
• Psikolojik Danışma: Sorun çözme, destek
• Eğitsel Rehberlik: Öğrenme güçlükleri, çalışma alışkanlıkları

Özel Eğitim:
• Görme Engelliler: Braille alfabesi, sesli kitaplar
• İşitme Engelliler: İşaret dili, işitme cihazları
• Zihinsel Engelliler: Bireyselleştirilmiş eğitim programı (BEP)
• Öğrenme Güçlüğü (Disleksi): Okuma, yazma, matematikte güçlük
• Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)
• Otizm Spektrum Bozukluğu: Sosyal iletişim güçlüğü
• Üstün Yetenekliler: Farklılaştırılmış eğitim

Bireyselleştirilmiş Eğitim Programı (BEP):
• Her özel eğitim öğrencisi için ayrı plan
• Aile, öğretmen, rehber öğretmen iş birliği
• Yıllık hedefler ve kısa dönem hedefleri

Kaynaştırma: Özel eğitim gerektiren bireylerin normal eğitim ortamlarında eğitimi`,
        formulas: [],
        examples: [
          { id: 'e41', question: 'Disleksi hangi tür bir öğrenme güçlüğüdür?\nA) Sadece okuma\nB) Sadece yazma\nC) Okuma, yazma ve matematik\nD) Sadece matematik', solution: 'C) Okuma, yazma ve matematik - Disleksi temel olarak okuma güçlüğü olmakla birlikte yazma ve matematik becerilerini de etkileyebilir.', hint: 'Disleksi: Okuma güçlüğü, harfleri karıştırma, ters/sola yazma', difficulty: 'medium', examType: 'KPSS' },
        ]
      },
    ]
  },
  {
    id: 'fen-bilimleri',
    name: 'Fen Bilimleri',
    icon: 'FlaskConical',
    color: 'bg-cyan-600',
    examTypes: ['KPSS', 'YKS', 'DGS'],
    topics: [
      {
        id: 'fizik',
        name: 'Fizik',
        examFrequency: 'high',
        content: `Hareket ve Kuvvet:
• Hız: v = Δx / Δt (m/s)
• İvme: a = Δv / Δt (m/s²)
• Newton'un 1. Yasası (Eylemsizlik): Cisim dengedeyse durumu değişmez
• Newton'un 2. Yasası: F = m × a
• Newton'un 3. Yasası (Etki-Tepki): F₁₂ = -F₂₁

Enerji:
• Kinetik Enerji: Eₖ = ½mv²
• Potansiyel Enerji: Eₚ = mgh
• Mekanik Enerji: Eₘ = Eₖ + Eₚ
• Enerjinin Korunumu: Kapalı sistemde toplam enerji sabit

Isı ve Sıcaklık:
• Sıcaklık: Birimin ısı derecesi (°C, K)
• Isı: Enerji transferi (Joule, kalori)
• Q = m × c × ΔT (Isı formülü)
• c: Özgül ısı (su için 1 cal/g°C = 4186 J/kg°C)

Elektrik:
• Ohm Kanunu: V = I × R
• Güç: P = V × I = I² × R = V² / R
• Dirençler seri: Rₑₛ = R₁ + R₂ + ...
• Dirençler paralel: 1/Rₑₛ = 1/R₁ + 1/R₂ + ...

Optik:
• Işık hızı: c = 3 × 10⁸ m/s
• Yansıma: Geliş açısı = Yansıma açısı
• Kırılma: n₁sin(θ₁) = n₂sin(θ₂)
• Ayna formülü: 1/f = 1/a + 1/b`,
        formulas: [
          { id: 'f60', name: 'Newton 2. Yasası', formula: 'F = m × a', description: 'Kuvvet = kütle × ivme', example: '10 kg kütle 2 m/s² ivme → F = 20 N', category: 'Fizik' },
          { id: 'f61', name: 'Kinetik Enerji', formula: 'Eₖ = ½mv²', description: 'Hareket enerjisi', example: 'm=2kg, v=10m/s → Eₖ = ½×2×100 = 100 J', category: 'Fizik' },
          { id: 'f62', name: 'Potansiyel Enerji', formula: 'Eₚ = mgh', description: 'Yerçekimi potansiyel enerjisi', example: 'm=5kg, h=10m → Eₚ = 5×10×10 = 500 J', category: 'Fizik' },
          { id: 'f63', name: 'Isı Formülü', formula: 'Q = m × c × ΔT', description: 'm:kütle, c:özgül ısı, ΔT:sıcaklık farkı', example: '200g su 10°C ısıtılırsa Q = 200×1×10 = 2000 cal', category: 'Fizik' },
          { id: 'f64', name: 'Ohm Kanunu', formula: 'V = I × R', description: 'Gerilim = Akım × Direnç', example: 'I=2A, R=5Ω → V = 10V', category: 'Fizik' },
        ],
        examples: [
          { id: 'e42', question: 'Kütlesi 5 kg olan bir cisme 20 N luk kuvvet uygulanıyor. İvmesi kaç m/s² dir?', solution: 'F = ma → 20 = 5 × a → a = 4 m/s²', hint: 'Newton 2. yasası: F=ma', difficulty: 'easy', examType: 'KPSS' },
          { id: 'e43', question: '200 gram suyun sıcaklığı 20°C den 70°C ye çıkarılırsa ne kadar ısı gerekir? (c_su = 1 cal/g°C)', solution: 'Q = m × c × ΔT = 200 × 1 × (70-20) = 200 × 50 = 10000 cal = 10 kcal', hint: 'Isı formülü: Q = mcΔT', difficulty: 'medium', examType: 'YKS' },
        ]
      },
      {
        id: 'kimya',
        name: 'Kimya',
        examFrequency: 'medium',
        content: `Atom ve Periyodik Sistem:
• Atom: Proton (+), Nötron (nötr), Elektron (-)
• Atom numarası: Proton sayısı
• Kütle numarası: Proton + Nötron
• İzotop: Aynı atom numarası, farklı kütle numarası

Periyodik Tablo:
• 7 periyot (sırası), 18 grup (sütun)
• A grupları: Ana grup elementleri
• B grupları: Geçiş metal elementleri
• Metal-Ametal sınırı: Basamak çizgisi

Kimyasal Bağlar:
• İyonik bağ: Elektron alışverişi (metal+ametal)
• Kovalent bağ: Elektron paylaşımı (ametal+ametal)
• Metalik bağ: Metal atomları arası

Asit-Baz:
• pH: 0-7 asit, 7 nötr, 7-14 baz
• pH + pOH = 14 (25°C de)
• Asit özellikleri: Ekşi, kırmızı turnusol, H+ verir
• Baz özellikleri: Acı, mavi turnusol, OH- verir

Maddenin Halleri:
• Katı: Belirli şekil-hacim, moleküller sıkı
• Sıvı: Belirli hacim, şekilsiz, moleküller gevşek
• Gaz: Şekilsiz-hacimsiz, moleküller serbest
• Plazma: İyonize gaz`,
        formulas: [
          { id: 'f65', name: 'pH + pOH', formula: 'pH + pOH = 14', description: '25°C de su için geçerli', example: 'pH=3 ise pOH=11', category: 'Kimya' },
          { id: 'f66', name: 'Mol', formula: 'n = m/M', description: 'n:mol sayısı, m:kütle, M:molar kütle', example: '18g H₂O (M=18) → n = 18/18 = 1 mol', category: 'Kimya' },
        ],
        examples: [
          { id: 'e44', question: 'pH sı 3 olan bir çözeltinin pOH u kaçtır?', solution: 'pH + pOH = 14 → 3 + pOH = 14 → pOH = 11', hint: '25°C de pH + pOH = 14', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
      {
        id: 'biyoloji',
        name: 'Biyoloji',
        examFrequency: 'medium',
        content: `Hücre:
• Canlıların yapı ve işlev birimi
• Prokaryotik: Çekirdek zarı yok (bakteri)
• Ökaryotik: Çekirdek zarı var (bitki, hayvan, mantar)

Hücre Organelleri:
• Nükleus (Çekirdek): DNA, kontrol merkezi
• Mitokondri: Hücre solunumu, ATP üretimi
• Ribozom: Protein sentezi
• Endoplazmik Retikulum: Protein ve lipit sentezi
• Golgi Cisimciği: Paketleme ve salgılama
• Lizozom: Sindirim ve parçalama
• Kloroplast: Fotosentez (sadece bitkilerde)
• Hücre zarı: Maddelerin giriş-çıkış kontrolü
• Hücre duvarı: Destek ve koruma (bitki, mantar, bakteri)

Fotosentez:
• 6CO₂ + 6H₂O + Işık enerjisi → C₆H₁₂O₆ + 6O₂
• Kloroplastta gerçekleşir
• Bitkilerde fotosentez

Hücre Solunumu:
• C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP
• Mitokondride gerçekleşir
• Tüm canlılarda solunum

Genetik:
• DNA: Genetik bilgi taşıyıcısı
• RNA: Protein sentezinde aracı
• Gen: DNA üzerindeki fonksiyonel birim
• Kromozom: DNA + protein
• Mitoz: Hücre bölünmesi (2n → 2n)
• Mayoz: Eşeyli üreme hücre bölünmesi (2n → n)

Ekosistem:
• Üreticiler: Fotosentez yapan canlılar (bitkiler)
• Tüketiciler: Başka canlılarla beslenenler
• Ayrıştırıcılar: Ölü organik maddeleri parçalayanlar`,
        formulas: [],
        examples: [
          { id: 'e45', question: 'Hücrede enerji (ATP) üretimi hangi organelde gerçekleşir?\nA) Ribozom\nB) Mitokondri\nC) Golgi\nD) Lizozom', solution: 'B) Mitokondri - Hücrenin enerji merkezidir. Solunumla ATP üretir.', hint: 'Mitokondri: "hücrenin güç merkezi"', difficulty: 'easy', examType: 'KPSS' },
        ]
      },
    ]
  },
];

export const memoryTechniques: MemoryTechnique[] = [
  {
    id: 'mt1',
    name: 'Zihin Haritası (Mind Mapping)',
    description: 'Konuları merkezden dallara ayırarak görsel harita oluşturma tekniği',
    category: 'nöroloji',
    science: 'Beynimiz bilgileri ağ yapısında depolar. Zihin haritaları, beynin doğal çalışma biçimine uygundur. Sağ ve sol beyin loblarını birlikte kullanarak hem görsel hem de mantıksal bağlantılar kurulur. Çalışmalar %40 daha iyi hatırlama sağladığını göstermiştir.',
    steps: [
      'Sayfanın ortasına ana konuyu yazın ve bir resim/draw çizin',
      'Ana konudan ana dallar çıkarın (5-7 ana dal ideal)',
      'Her dalı alt dallara ayırın (detaylandırın)',
      'Renkleri kullanın (her dal farklı renk)',
      'Resimler, semboller ve kodlamalar ekleyin',
      'Anahtar kelimeler kullanın (uzun cümlelerden kaçının)'
    ],
    example: 'Matematik formüllerini zihin haritasıyla: Merkeze "Matematik" yaz, dallar: "Üçgen", "Dörtgen", "Çember", "Denklem". Üçgen dalından: "Pisagor", "Alan", "Açılar" alt dalları. Her formülü bir resimle destekle.'
  },
  {
    id: 'mt2',
    name: 'Mekân Tekniği (Method of Loci / Hafıza Sarayı)',
    description: 'Bilgileri tanıdık mekânlara yerleştirerek hatırlama tekniği',
    category: 'nöroloji',
    science: 'Hipokampus (mekânsal hafıza merkezi) çalışır. Antik çağlardan beri kullanılan bu teknik, mekânsal hafızayı aktive eder. Beyin görsel ve mekânsal bilgileri diğer bilgi türlerine göre daha kolay işler. Nöroplastisite sayesinde bu teknik tekrarla güçlenir.',
    steps: [
      'Aşina olduğunuz bir mekân seçin (ev, okul, park)',
      'Mekândaki yerleri belirleyin (kapı, dolap, pencere)',
      'Her bilgiyi bu yerlere zihinsel olarak yerleştirin',
      'Bilgileri mümkün olduğunca absürt/canlı hayal edin',
      'Rotanızı belirleyin ve her zaman aynı yolu izleyin',
      'Tekrar edin ve bilgileri yerlerinden toplayın'
    ],
    example: 'Tarih tarihlerini hatırlamak için evinizi kullanın: Kapıda 1453 (İstanbul un fethi - kapıdan girerken Fatih in askerlerini hayal edin), Kanepeye 1923 (Cumhuriyet - kanepeye otururken bayrak hayal edin).'
  },
  {
    id: 'mt3',
    name: 'Pomodoro Tekniği',
    description: '25 dakika odaklanma + 5 dakika mola döngüsü',
    category: 'psikoloji',
    science: 'Dikkat süresi doğal olarak 20-25 dakikada bir düşer. Periyodik molalar, prefrontal korteksi (odaklanma merkezi) dinlendirir ve dopamin seviyesini düzenler. Araştırmalar pomodronun verimliliği %25-40 artırdığını göstermiştir.',
    steps: [
      'Çalışılacak konuyu belirleyin',
      'Zamanlayıcıyı 25 dakikaya ayarlayın',
      '25 dakika boyunca sadece o konuya odaklanın',
      'Zaman dolduğunda 5 dakika mola verin',
      '4 pomodoro sonra 15-30 dakika uzun mola',
      'Gün sonunda kaç pomodoro yaptığınızı takip edin'
    ],
    example: 'Matematik çalışırken: 25 dk üslü sayılar, 5 dk mola (yürüyüş/su), 25 dk köklü sayılar, 5 dk mola, 25 dk denklemler... 4. pomodoro sonrası 20 dk uzun mola.'
  },
  {
    id: 'mt4',
    name: 'Feynman Tekniği',
    description: 'Konuyu basit bir dille sanki birine anlatıyormuş gibi öğrenme',
    category: 'psikoloji',
    science: 'Öğretme, öğrenmenin en etkili yollarından biridir. Konuyu basitleştirmek için beynin farklı bölgeleri çalışır. Aktif geri çağırma (active recall) hipokampüs ve prefrontal korteksi güçlendirir. Öğrenme kalıcılığı %90 lara çıkar.',
    steps: [
      'Konuyu seçin ve boş bir kağıda yazın',
      'Konuyu 6 yaşındaki bir çocuğa anlatır gibi basitleştirin',
      'Kullandığınız dil basit ve teknik terimlerden arınmış olmalı',
      'Takıldığınız yerleri işaretleyin ve tekrar çalışın',
      'Benzetmeler ve örnekler kullanın',
      'Boşluklar kaldığında kaynağa dönüp tekrar edin'
    ],
    example: 'Fotosentezi anlatmak: "Bitkiler güneşten enerji alır, bu enerjiyle su ve havayı şeker ve oksijene çevirir. Tıpkı bir fabrika gibi, hammadde alıp ürün üretirler."'
  },
  {
    id: 'mt5',
    name: 'Spaced Repetition (Aralıklı Tekrar)',
    description: 'Bilgileri artan aralıklarla tekrar etme tekniği',
    category: 'nöroloji',
    science: 'Ebbinghaus un unutma eğrisine göre, bilgi öğrenildikten hemen sonra hızla unutulur. Aralıklı tekrar, long-term potansiyasyon (LTP) ile sinaptik bağları güçlendirir. Anki, Quizlet gibi uygulamalar bu prensibe dayanır. En etkili öğrenme tekniklerinden biridir.',
    steps: [
      'Öğrenilecek konuları küçük kartlara/notlara bölün',
      '1. tekrar: Öğrendikten 1 gün sonra',
      '2. tekrar: 3 gün sonra',
      '3. tekrar: 7 gün sonra',
      '4. tekrar: 14 gün sonra',
      '5. tekrar: 30 gün sonra',
      'Zorlandığınız konuları daha sık tekrar edin'
    ],
    example: 'Pazartesi: Üçgen formülleri. Salı: Tekrar. Perşembe: Tekrar. Gelecek Pazartesi: Tekrar. Gelecek ay: Tekrar. Her tekrarda kendinizi test edin.'
  },
  {
    id: 'mt6',
    name: 'Chunking (Kümeleme/Parçalama)',
    description: 'Bilgileri anlamlı gruplara/kümelere ayırma',
    category: 'nöroloji',
    science: 'Beynin çalışma belleği (working memory) aynı anda 5-9 (7±2) bilgiyi işleyebilir. Chunking ile birçok bilgi tek bir "parça" haline getirilir. Prefrontal korteksin yükü azalır ve bilgi uzun süreli hafızaya daha kolay aktarılır.',
    steps: [
      'Çok sayıda/bilgiyi öğrenmeniz gerektiğinde gruplandırın',
      'Her grubu bir başlık/kategori altında toplayın',
      'Gruplar arası bağlantılar kurun',
      'Her grup için bir anahtar kelime/resim belirleyin',
      'Önce grupları öğrenin, sonra detaylara inin',
      'Tekrar ederken grupları kullanın'
    ],
    example: 'Tarih tarihlerini öğrenirken: Osmanlı kuruluş dönemi (1299-1453), Yükselme (1453-1600), Gerileme (1699-1908) şeklinde 3 ana kümeye ayırın. Her küme içinde alt kümeleme yapın.'
  },
  {
    id: 'mt7',
    name: 'Mnemonik (İlk Harf Tekniği)',
    description: 'Anlatılacak bilgilerin ilk harflerini bir kelime/cümle haline getirme',
    category: 'genel',
    science: 'İlk harfler bir araya getirilerek anlamlı bir kelime oluşturulduğunda, beyin bu kelimeyi bir çapa (anchor) olarak kullanır. Kodlama özgünlüğü prensibi gereği, kendi oluşturduğunuz mnemonikler daha etkilidir.',
    steps: [
      'Öğrenilecek liste/kelimeleri yazın',
      'Her kelimenin ilk harfini alın',
      'Bu harflerden anlamlı bir kelime/cümle oluşturun',
      'Mümkünse komik/absürt olsun (daha akılda kalıcı)',
      'Kendi cümlenizi kendiniz oluşturun',
      'Tekrar ederken kendi cümlenizi hatırlayın'
    ],
    example: 'Trigonometrik fonksiyonların işaretleri: "ALL Students Take Calculus" → ALL (hepsi +: sin, cos, tan), Students (sin +), Take (tan +), Calculus (cos +). Türkçe: "Hepsi Sağlıklı Çalışsın"'
  },
  {
    id: 'mt8',
    name: 'Dual Coding (Çift Kodlama)',
    description: 'Her bilgiyi hem sözel hem görsel olarak kodlama',
    category: 'nöroloji',
    science: 'Allan Paivio nun çift kodlama kuramına göre, bilgiler hem sözel (logogen) hem görsel (imagen) sistemlerde depolanırsa daha iyi hatırlanır. Görsel ve sözel işlemleyici sistemler birlikte çalıştığında hafıza performansı %50-100 artar.',
    steps: [
      'Öğrendiğiniz her kavram için bir resim/şema çizin',
      'Kavramı kendi sözlerinizle yazın',
      'Resim ve metni birbirine bağlayın',
      'Beyaz kağıda kendi çiziminizi yapın (hazır resim değil)',
      'Renkleri ve sembolleri kullanın',
      'Tekrar ederken önce resmi hatırlamaya çalışın'
    ],
    example: 'Pisagor teoremini öğrenirken: Üçgen çizin, kenarları karelerle gösterin, a²=b²+c² yazın. Altına "İstanbul Boğazı Köprüsü" gibi gerçek hayattan bir örnek verin.'
  },
  {
    id: 'mt9',
    name: 'Interleaving (Karışık Çalışma)',
    description: 'Farklı konuları birbirine karıştırarak çalışma',
    category: 'psikoloji',
    science: 'Aynı konuyu uzun süre çalışmak (blok çalışma) verimsizdir. Karışık çalışma, beyinde farklı bağlantılar kurulmasını sağlar. Ayırt etme becerisi gelişir ve bilgiler daha derin işlenir. Araştırmalar karışık çalışmanın %43 daha etkili olduğunu göstermiştir.',
    steps: [
      'Çalışma sürenizi 30-45 dk lık dilimlere ayırın',
      'Her dilimde farklı bir konu/konu başlığı çalışın',
      'Örneğin: Matematik (30dk) → Türkçe (30dk) → Tarih (30dk)',
      'Aynı oturumda birbirine yakın konuları karıştırmayın',
      'Problem çözerken farklı türden soruları karıştırın',
      'Tekrar seanslarında da farklı konulardan tekrar edin'
    ],
    example: 'Bir çalışma oturumunda: 25 dk matematik problemi, 5 dk mola, 25 dk Türkçe paragraf, 5 dk mola, 25 dk tarih tekrarı. Ertesi gün farklı bir sırayla.'
  },
  {
    id: 'mt10',
    name: 'Active Recall (Aktif Geri Çağırma)',
    description: 'Notlara bakmadan bilgiyi zihinden çağırma pratiği',
    category: 'nöroloji',
    science: 'Pasif tekrar (not okuma) yerine aktif geri çağırma, beynin sinaptik bağlarını çok daha güçlü şekilde aktive eder. Retrival practice (hatırlama pratiği) uzun süreli hafızayı güçlendirir. Test etme etkisi (testing effect) olarak da bilinir.',
    steps: [
      'Konuyu okuyun/anlayın',
      'Notları kapatın',
      'Boş bir kağıda konuyu kendi sözlerinizle yazın',
      'Formülleri zihinden yazın',
      'Sonra notlarla karşılaştırın',
      'Eksik/boş kalan yerleri tekrar çalışın',
      'Bu döngüyü düzenli tekrarlayın'
    ],
    example: 'Üçgen formüllerini çalıştıktan sonra: Kağıdı kapatın ve tüm formülleri (Pisagor, Alan, sin, cos) zihinden yazmaya çalışın. Sonra kontrol edin, eksikleri tekrar edin.'
  },
  {
    id: 'mt11',
    name: 'Sleep Learning (Uyku ve Öğrenme)',
    description: 'Uyku öncesi ve sonrası öğrenme stratejileri',
    category: 'nöroloji',
    science: 'Uyku sırasında hipokampus korteks arasında bellek transferi (consolidation) gerçekleşir. REM uykusu duygusal bellekleri, yavaş dalga uykusu bildirisel bellekleri pekiştirir. 7-9 saat uyku öğrenme performansını %20-40 artırır. Uyku öncesi öğrenilen bilgiler daha iyi tutulur.',
    steps: [
      'Önemli/zor konuları uyumadan 1-2 saat önce çalışın',
      'Uyumadan önce 10-15 dk tekrar yapın (hızlı gözden geçirme)',
      'Düzenli uyku saatleri belirleyin (en az 7 saat)',
      'Öğle uykusu (20-30 dk) öğrenmeyi pekiştirir',
      'Uyandıktan hemen sonra 10 dk tekrar yapın',
      'Gece yarısından önce uyumaya özen gösterin'
    ],
    example: 'Akşam 9-10 arası zor matematik formüllerini çalışın, 10:30 da yatağa gidin, sabah 7 da kalkın ve ilk iş olarak dün akşamki formülleri 10 dk tekrar edin.'
  },
  {
    id: 'mt12',
    name: 'Cornell Not Alma Sistemi',
    description: 'Not sayfasını 3 bölüme ayırarak sistematik not alma',
    category: 'genel',
    science: 'Not alma sırasında aktif dinleme ve seçme yapılır. Notları özetleme işlemi, bilgiyi işleme (elaborative processing) derinliğini artırır. Üç bölümlü yapı, tekrar için farklı modaliteler sunar. Araştırmalar Cornell sisteminin not alma verimliliğini %30 artırdığını göstermiştir.',
    steps: [
      'Sayfayı 3 bölmeye ayırın: Notlar (sağ, geniş), Anahtar Kelimeler (sol, dar), Özet (alt)',
      'Ders/çalışma sırasında sağ bölüme not alın',
      'Notlar bölümüne kısa cümleler ve anahtar kelimeler yazın',
      'Çalışma bittikten sonra sol bölüme sorular/anahtar kelimeler yazın',
      '24 saat içinde alt bölüme bir özet yazın',
      'Tekrar ederken önce sol bölüme bakın, cevapları sağda kontrol edin'
    ],
    example: 'Sağ: "Pisagor: a²=b²+c², dik üçgende hipotenüsün karesi diğer iki kenarın karesi toplamıdır. 3-4-5 özel üçgen." Sol: "Pisagor formülü nedir?" Alt: "Dik üçgende hipotenüs, diğer kenarlara bağlı olarak hesaplanır."'
  },
];

export const examTips: ExamTip[] = [
  {
    id: 'tip1',
    examType: 'KPSS',
    category: 'Genel Strateji',
    title: 'KPSS Sınav Stratejileri',
    content: 'KPSS (Kamu Personeli Seçme Sınavı) genel yetenek ve genel kültür ile eğitim bilimleri alanlarından oluşur. 120 soru, 150 dakika sürelidir. Matematik ve Türkçe soruları ağırlıklıdır.',
    strategies: [
      'Türkçe ve Matematik sorularıyla başlayın (en yüksek net getirisi)',
      'Zor soruları işaretleyip geçin, zaman kalırsa dönün',
      'Her soru için ortalama 75 saniye ayırın',
      'Paragraf sorularında önce soruyu okuyun, sonra metni',
      'Matematikte şıkları yerine koyma ( deneme-yanılma) yöntemini kullanın',
      'Tarih ve coğrafyada harita/şema çizerek hatırlayın',
      'Vatandaşlıkta anayasa maddelerini özet öğrenin',
      'Eğitim bilimlerinde kuramcıları ve evrelerini ezberleyin',
      'Deneme sınavlarında zaman tutun',
      'Son 15 dakikada boş bırakmayın (negatif puanlama yok)'
    ]
  },
  {
    id: 'tip2',
    examType: 'DGS',
    category: 'Genel Strateji',
    title: 'DGS Sınav Stratejileri',
    content: 'DGS (Dikey Geçiş Sınavı), önlisans mezunlarının lisansa geçişi için yapılır. Sayısal ve Sözel Yetenek olmak üzere iki bölümden oluşur. Toplam 100 soru, 150 dakika sürelidir.',
    strategies: [
      'Güçlü olduğunuz bölümden başlayın',
      'Sayısal Yetenek: Matematik ve geometri soruları ağırlıklı',
      'Sözel Yetenek: Türkçe ve mantık soruları ağırlıklı',
      'Her bölüm için 75 dakika ayırın',
      'Matematikte formül kartları hazırlayın',
      'Geometride şekil çizerek çözün',
      'Mantık sorularında tablo/şema kullanın',
      'Zaman yönetimi kritik, zor soruları atlayın',
      'Deneme sınavlarında gerçek sınav koşullarını simüle edin',
      'Sınav öncesi son 1 hafta hafif tekrar yapın'
    ]
  },
  {
    id: 'tip3',
    examType: 'ALES',
    category: 'Genel Strateji',
    title: 'ALES Sınav Stratejileri',
    content: 'ALES (Akademik Personel ve Lisansüstü Eğitimi Giriş Sınavı), akademik kariyer yapmak isteyenler için zorunludur. Sayısal ve Sözel testlerden oluşur. 100 soru, 150 dakika sürelidir.',
    strategies: [
      'Sayısal Ağırlıklı veya Sözel Ağırlıklı tercihinize göre hazırlanın',
      'Matematik soruları DGS den daha zor ve kapsamlıdır',
      'Geometri sorularında analitik geometri ağırlıklıdır',
      'Sözel bölümde felsefe ve bilim soruları çıkabilir',
      'Her soru için ortalama 90 saniye planlayın',
      'Sayısal testte hesaplamalar için süre ayırın',
      'Paragraf sorularında mantık hatalarına dikkat edin',
      'Önce kolay soruları çözün, güven ve zaman kazanın',
      'Standart sapma sistemi olduğu için çok zor sorular önemli',
      'Düzenli deneme ile hız ve doğruluk artırın'
    ]
  },
  {
    id: 'tip4',
    examType: 'Tüm Sınavlar',
    category: 'Zaman Yönetimi',
    title: 'Sınavda Zaman Yönetimi',
    content: 'Sınav başarısında zaman yönetimi en kritik faktörlerden biridir. Doğru strateji ile aynı bilgi düzeyinde çok daha yüksek puan alabilirsiniz.',
    strategies: [
      'Sınava ilk 5 dakika tüm soruları gözden geçirin (tarama)',
      'Kolay sorularla başlayın (ilk 20 dk)',
      'Orta zorluktaki soruları çözün (sonraki 60 dk)',
      'Zor soruları en son bırakın (son 40 dk)',
      'Her soruda 1 dk dan fazla takılmayın',
      'İşaretlediğiniz sorulara dönmek için zaman ayırın',
      'Son 15 dakikada mutlaka tüm soruları cevaplandırın',
      'Cevap kartını sürekli doldurun (en sona bırakmayın)',
      'Rahat bir tempo bulun, panik yapmayın',
      'Bir soruya takılırsanız derin nefes alın ve geçin'
    ]
  },
  {
    id: 'tip5',
    examType: 'Tüm Sınavlar',
    category: 'Psikolojik Hazırlık',
    title: 'Sınav Öncesi ve Sırası Psikolojik Hazırlık',
    content: 'Sınav başarısında psikolojik hazırlık, akademik hazırlık kadar önemlidir. Stres yönetimi, özgüven ve olumlu zihniyet kritik rol oynar.',
    strategies: [
      'Sınavdan 1 hafta önce gece geç saatlere kadar çalışmayın',
      'Sınavdan önceki gece 7-8 saat uyuyun',
      'Sınav sabahı hafif bir kahvaltı yapın',
      'Sınava erken gidin, son dakika stresi yaşamayın',
      'Soruları gördüğünüzde panik yapmayın, nefes alın',
      '"Herkes zorlanıyor" düşüncesiyle rahatlayın',
      'Bir soruyu bilemediğinizde moraliniz bozulmasın',
      'Olumlu iç diyalog kurun: "Bu soruyu çözebilirim"',
      'Sınav aralarında (mola yoksa) yerinizde esneme yapın',
      'Sınav sonrası hemen cevap anahtarına bakmayın'
    ]
  },
  {
    id: 'tip6',
    examType: 'Tüm Sınavlar',
    category: 'Matematik Çözüm İpuçları',
    title: 'Matematik Sorularında İpuçları',
    content: 'Matematik sorularında zaman kazandıran pratik ipuçları ve kısayollar. Bu teknikler sınavda kritik dakikalar kazandırır.',
    strategies: [
      'Önce şıkları kontrol edin, bazen deneme-yanılma daha hızlıdır',
      'x=0, x=1 gibi özel değerler vererek deneyin',
      'Şıkları soruya yerine koyarak çözüm bulabilirsiniz',
      'Oran-orantı sorularında çarpma yolu kullanın',
      'Yüzde sorularında 100 üzerinden hesaplayın',
      'Köklü sayılarda √2≈1.4, √3≈1.7 yaklaşıklarını kullanın',
      'Permütasyon-kombinasyon problemlerinde önce küçük örnek düşünün',
      'Olasılık sorularında tüm durum sayısını doğru bulun',
      'Geometride özel üçgenleri kullanın (3-4-5, 5-12-13)',
      'Analitik geometride çizim yapın, görsel çözün'
    ]
  },
];

export const getSubjectById = (id: string) => subjects.find(s => s.id === id);
export const getTopicById = (subjectId: string, topicId: string) => {
  const subject = getSubjectById(subjectId);
  return subject?.topics.find(t => t.id === topicId);
};
export const getAllFormulas = () => {
  const formulas: Array<{formula: import('@/types').Formula, subject: string, topic: string}> = [];
  subjects.forEach(subject => {
    subject.topics.forEach(topic => {
      topic.formulas?.forEach(formula => {
        formulas.push({ formula, subject: subject.name, topic: topic.name });
      });
    });
  });
  return formulas;
};
export const getAllExamples = () => {
  const examples: Array<{example: import('@/types').Example, subject: string, topic: string}> = [];
  subjects.forEach(subject => {
    subject.topics.forEach(topic => {
      topic.examples?.forEach(example => {
        examples.push({ example, subject: subject.name, topic: topic.name });
      });
    });
  });
  return examples;
};
