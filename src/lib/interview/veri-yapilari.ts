import { Q, type InterviewTopic } from "./types";

export const veriYapilari: InterviewTopic = {
  id: "veri-yapilari",
  group: "Yazılım temelleri",
  title: "Veri Yapıları ve Algoritmalar",
  description: "Big-O, dizi/bağlı liste/yığın/kuyruk, hash tablosu, ağaçlar, heap, sıralama algoritmaları, arama ve graf gezintisi.",
  categories: [
    {
      id: "temel",
      title: "Temel kavramlar",
      questions: [
        Q("temel-1", 1, "Big-O notasyonu nedir?",
`Algoritmanın **girdi büyüdükçe** zaman/bellek **büyüme oranını** gösterir (en kötü durum odaklı).
Sık görülenler (hızlıdan yavaşa): **O(1)** sabit, **O(log n)** (ikili arama), **O(n)** (doğrusal tarama), **O(n log n)** (iyi sıralamalar), **O(n²)** (iç içe döngü), **O(2ⁿ)** (üstel).
Sabitler ve küçük terimler atılır: ¦3n + 5¦ → **O(n)**.`),
        Q("temel-2", 1, "Array (dizi) ile linked list (bağlı liste) farkı nedir?",
`- **Array**: Ardışık bellek; indeksle erişim **O(1)**; ortaya ekleme/silme **O(n)**; boyut genelde sabit.
- **Linked list**: Düğümler **işaretçilerle** bağlı; ekleme/silme (düğüm biliniyorsa) **O(1)**; erişim **O(n)**; ek bellek (işaretçi).`),
        Q("temel-3", 1, "Stack ve queue nedir?",
`- **Stack (yığın)**: **LIFO** (son giren ilk çıkar). İşlemler: **push, pop, peek**. Kullanım: geri alma, **fonksiyon çağrı yığını**, parantez kontrolü, DFS.
- **Queue (kuyruk)**: **FIFO** (ilk giren ilk çıkar). **enqueue, dequeue**. Kullanım: görev kuyruğu, **BFS**. **Deque**: iki uçtan.`),
        Q("temel-4", 2, "Hash table nasıl çalışır? Çakışma (collision) nasıl çözülür?",
`Anahtar, **hash fonksiyonu** ile bir indekse dönüştürülür; ekleme/arama/silme **ortalama O(1)**, en kötü **O(n)**.
Çakışma çözümü: **chaining** (aynı kovada liste/ağaç) veya **open addressing** (başka boş yuva arama). Yük oranı artınca tablo büyütülür (**rehash**).`),
        Q("temel-5", 2, "Recursion (özyineleme) nedir? Dikkat edilecekler?",
`Fonksiyonun **kendini çağırması**. İki şart: **base case** (durma koşulu) ve **küçülen alt problem**. Dikkat: base case yoksa **stack overflow**; aynı alt problemler tekrar hesaplanıyorsa **memoization / dinamik programlama**.
¦¦¦js
function faktoriyel(n) {
  if (n <= 1) return 1;          // base case
  return n * faktoriyel(n - 1);
}
¦¦¦`),
        Q("temel-6", 2, "Dynamic programming (dinamik programlama) nedir?",
`Problemi **örtüşen alt problemlere** bölüp sonuçları **saklayarak** (tekrar hesaplamayarak) çözme. **Memoization** (yukarıdan aşağı, önbellekli özyineleme) ve **tabulation** (aşağıdan yukarı tablo). Örn. **Fibonacci**: saf özyineleme **O(2ⁿ)**, DP ile **O(n)**.`),
      ],
    },
    {
      id: "agac",
      title: "Ağaçlar, heap ve graflar",
      questions: [
        Q("agac-1", 1, "Tree (ağaç) ve binary tree nedir?",
`**Ağaç**: Düğümler ve **ebeveyn–çocuk** ilişkisi olan hiyerarşik yapı (kök, yaprak, derinlik/yükseklik). **İkili ağaç (binary tree)**: Her düğümün **en çok iki** çocuğu vardır (sol/sağ).`),
        Q("agac-2", 2, "Binary Search Tree (BST) nedir? Karmaşıklığı?",
`Her düğümde **sol alt ağaç < düğüm < sağ alt ağaç**. Arama/ekleme/silme **ortalama O(log n)**; ağaç **dengesiz** (liste gibi) olursa **O(n)**. Dengeyi **AVL** veya **Red-Black** gibi **kendini dengeleyen** ağaçlar sağlar.`),
        Q("agac-3", 2, "Ağaç gezinti yöntemleri nelerdir? (inorder, preorder, postorder, level-order)",
`- **Inorder** (sol, kök, sağ): BST'de **sıralı** çıktı verir.
- **Preorder** (kök, sol, sağ): Ağacı kopyalama/serileştirme.
- **Postorder** (sol, sağ, kök): Silme/alt ağaç hesapları.
- **Level-order**: Seviye seviye, **kuyruk (BFS)** ile.`),
        Q("agac-4", 2, "Heap nedir? Min-heap ve max-heap?",
`**Heap**, **tam ikili ağaç** özelliğinde, genelde **dizide** tutulan bir yapıdır.
- **Min-heap**: Her düğüm çocuklarından **küçük/eşit**; kök **en küçük**.
- **Max-heap**: Kök **en büyük**.
**Ekleme ve kökü çıkarma O(log n)**, kökü okuma **O(1)**, diziden heap kurma **O(n)**. Kullanım: **öncelik kuyruğu (priority queue)**, **heap sort**, "en büyük k eleman".`,
"Heap ile BST'yi karıştırma: heap'te yalnızca ebeveyn-çocuk sırası var, tam sıralı arama yok."),
        Q("agac-5", 2, "BFS ve DFS nedir? Ne zaman hangisi?",
`Graf/ağaç gezintisi:
- **BFS (genişlik öncelikli)**: **Kuyruk** ile katman katman; **ağırlıksız en kısa yol** için.
- **DFS (derinlik öncelikli)**: **Yığın/özyineleme** ile derine; yol bulma, **döngü tespiti**, topolojik sıralama.
İkisi de **O(V + E)**.`),
        Q("agac-6", 2, "Graf nasıl temsil edilir?",
`- **Komşuluk listesi (adjacency list)**: Düğüm başına komşu listesi; **seyrek** graflarda bellek verimli.
- **Komşuluk matrisi**: V×V tablo; **yoğun** graflarda ve kenar sorgusu **O(1)**.`),
      ],
    },
    {
      id: "siralama",
      title: "Sıralama ve arama",
      questions: [
        Q("siralama-1", 1, "Sıralama algoritmalarını ve karmaşıklıklarını sayın.",
`| Algoritma | Ortalama | En kötü | Kararlı mı? |
|---|---|---|---|
| Bubble | O(n²) | O(n²) | Evet |
| Selection | O(n²) | O(n²) | Hayır |
| Insertion | O(n²) | O(n²) | Evet |
| Merge | O(n log n) | O(n log n) | Evet |
| Quick | O(n log n) | O(n²) | Hayır |
| Heap | O(n log n) | O(n log n) | Hayır |
**Kararlı (stable)**: Eşit anahtarlı öğelerin göreli sırası korunur.`,
"Tabloyu ezberle; 'hangisi en iyi' sorusunda 'duruma göre: küçük/neredeyse sıralı → insertion; genel → quick/merge' de."),
        Q("siralama-2", 2, "Bubble sort nasıl çalışır?",
`Komşu elemanları karşılaştırıp **yanlış sıradaysa yer değiştirir**; her turda en büyük öğe sona "kabarcık gibi" çıkar. **O(n²)**, ek bellek **O(1)**, **kararlı**. Dizi zaten sıralıysa "yer değiştirme olmadı" bayrağıyla **O(n)**'ye iner.
¦¦¦js
function bubbleSort(a) {
  for (let i = 0; i < a.length - 1; i++) {
    let degisti = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; degisti = true; }
    }
    if (!degisti) break;
  }
  return a;
}
¦¦¦`),
        Q("siralama-3", 2, "Merge sort nasıl çalışır?",
`**Böl–fethet**: Diziyi ikiye böl, her yarıyı özyinelemeli sırala, sonra iki sıralı yarıyı **birleştir**. **O(n log n)** her durumda, **kararlı**, ek bellek **O(n)**.
¦¦¦js
function mergeSort(a) {
  if (a.length < 2) return a;
  const o = a.length >> 1;
  const sol = mergeSort(a.slice(0, o)), sag = mergeSort(a.slice(o));
  const r = [];
  while (sol.length && sag.length) r.push(sol[0] <= sag[0] ? sol.shift() : sag.shift());
  return [...r, ...sol, ...sag];
}
¦¦¦`),
        Q("siralama-4", 2, "Quick sort nasıl çalışır? En kötü durum ne zaman?",
`Bir **pivot** seç; küçükleri pivotun soluna, büyükleri sağına ayır (**partition**); iki tarafı özyinelemeli sırala. Ortalama **O(n log n)**, **yerinde (in-place)**, pratikte hızlı. **En kötü O(n²)**: pivot hep en küçük/büyük seçilirse (örn. zaten sıralı dizide kötü pivot). Rastgele/medyan pivot ile önlenir. **Kararlı değil**.`),
        Q("siralama-5", 3, "Heap sort nasıl çalışır?",
`1. Diziyi **max-heap**'e çevir (**O(n)**).
2. Kökü (en büyük) sona al, heap boyutunu azalt, **heapify** et; tekrarla.
**O(n log n)**, **yerinde**, **kararlı değil**.`),
        Q("siralama-6", 1, "Binary search (ikili arama) nasıl çalışır?",
`**Sıralı** dizide orta elemanı hedefle karşılaştırıp aralığı **yarıya** indirir. **O(log n)**.
¦¦¦js
function ikiliArama(a, hedef) {
  let sol = 0, sag = a.length - 1;
  while (sol <= sag) {
    const o = (sol + sag) >> 1;
    if (a[o] === hedef) return o;
    if (a[o] < hedef) sol = o + 1; else sag = o - 1;
  }
  return -1;
}
¦¦¦`),
        Q("siralama-7", 2, "Sıralama algoritması seçerken neye bakılır? (kararlılık, bellek, veri durumu)",
`**Veri boyutu**, **zaten (neredeyse) sıralı mı**, **ek bellek** kısıtı, **kararlılık** ihtiyacı. Pratikte dillerin yerleşik sıralaması (**Timsort** gibi karma algoritmalar) çoğunlukla en iyi seçimdir; elle algoritma yazmak mülakat/öğrenme içindir.`),
      ],
    },
    {
      id: "klasik",
      title: "Klasik mülakat problemleri",
      questions: [
        Q("klasik-1", 2, "Two Sum: toplamı hedefe eşit iki sayıyı nasıl bulursunuz?",
`**Hash map** ile tek geçiş **O(n)**: Her sayı için ¦hedef - sayı¦ daha önce görüldü mü bak.
¦¦¦js
function twoSum(a, hedef) {
  const gorulen = new Map();
  for (let i = 0; i < a.length; i++) {
    const aranan = hedef - a[i];
    if (gorulen.has(aranan)) return [gorulen.get(aranan), i];
    gorulen.set(a[i], i);
  }
  return null;
}
¦¦¦
İç içe iki döngü (**O(n²)**) "kaba kuvvet" çözümüdür; önce onu söyleyip sonra optimize et.`,
"Önce basit çözümü söyle, sonra optimize et; düşünme sürecini sesli anlat."),
        Q("klasik-2", 2, "Geçerli parantez kontrolü (balanced parentheses) nasıl yapılır?",
`**Stack** kullan: açan parantezi **push**, kapananda tepedeki eşleşmeli mi bak ve **pop**. Sonunda yığın **boş** olmalı. **O(n)**.
¦¦¦js
function dengeli(s) {
  const eş = { ")": "(", "]": "[", "}": "{" };
  const y = [];
  for (const c of s) {
    if ("([{".includes(c)) y.push(c);
    else if (eş[c]) { if (y.pop() !== eş[c]) return false; }
  }
  return y.length === 0;
}
¦¦¦`),
        Q("klasik-3", 2, "Bağlı listeyi nasıl tersine çevirirsiniz? Döngü (cycle) nasıl tespit edilir?",
`**Ters çevirme**: Üç işaretçi (**önceki, şimdiki, sonraki**) ile bağları tek tek çevir, **O(n)** zaman, **O(1)** bellek.
**Döngü tespiti**: **Floyd (tavşan–kaplumbağa)**: Yavaş işaretçi 1, hızlı 2 adım; buluşurlarsa döngü vardır.`),
        Q("klasik-4", 2, "Bir kelimenin palindrom olup olmadığını nasıl kontrol edersiniz?",
`İki işaretçi (baş ve son) ile içeriye doğru karşılaştır; **O(n)**. Önce harf büyüklüğünü ve harf olmayan karakterleri **normalize et**.
¦¦¦js
function palindrom(s) {
  const t = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (let i = 0, j = t.length - 1; i < j; i++, j--) if (t[i] !== t[j]) return false;
  return true;
}
¦¦¦`),
        Q("klasik-5", 2, "Dizideki tekrarları kaldırın / en sık geçen elemanı bulun.",
`**Set** ile tekrarları kaldır: ¦[...new Set(dizi)]¦ (**O(n)**). En sık eleman: **Map/nesne ile sayım** (frekans tablosu) ve en büyüğü seçme (**O(n)**). Sıralayarak çözmek **O(n log n)**'dir.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 1, "Veri yapısı nedir? Neden önemlidir? Hangi türleri vardır?",
`Veriyi **verimli saklama, erişme ve değiştirme** düzenidir. Seçim, işlemlerin **hızını ve bellek kullanımını** belirler. Türler: **doğrusal** (dizi, bağlı liste, yığın, kuyruk), **doğrusal olmayan** (ağaç, graf, heap), **hash tabloları**.`),
        Q("sik-2", 2, "Dizi/string problemlerinde two pointers ve sliding window kalıpları nedir?",
`- **Two pointers**: İki işaretçiyi **baştan-sondan** ya da **aynı yönde** ilerletmek (palindrom, sıralı dizide toplam bulma).
- **Sliding window**: Sabit/değişken uzunlukta **pencereyi kaydırarak** her seferinde sıfırdan hesaplamamak.
¦¦¦js
// Boyutu k olan alt dizinin en büyük toplamı: O(n)
function enBuyukToplam(a, k) {
  let pencere = a.slice(0, k).reduce((x, y) => x + y, 0), en = pencere;
  for (let i = k; i < a.length; i++) {
    pencere += a[i] - a[i - k];   // yeni gireni ekle, çıkanı düş
    en = Math.max(en, pencere);
  }
  return en;
}
¦¦¦`),
        Q("sik-3", 1, "FizzBuzz'ı yazın.",
`3'e bölünürse **Fizz**, 5'e bölünürse **Buzz**, ikisine de bölünürse **FizzBuzz**, aksi halde sayı. **Önce 15 (ikisi) kontrolü** yapılır.
¦¦¦js
for (let i = 1; i <= 100; i++) {
  console.log(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : i);
}
¦¦¦`),
        Q("sik-4", 2, "Fibonacci'yi verimli nasıl hesaplarsınız?",
`Saf özyineleme **O(2ⁿ)**'dir (aynı alt problemler tekrar hesaplanır). **Döngü** ile **O(n)** zaman, **O(1)** bellek:
¦¦¦js
function fib(n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}
¦¦¦
Alternatif: **memoization (dinamik programlama)**.`),
        Q("sik-5", 3, "Böl-fethet algoritmalarının karmaşıklığı nasıl bulunur? (T(n) = 2T(n/2) + n)",
`Her adımda problem **iki yarıya** bölünür (2T(n/2)) ve **birleştirme/ayırma** O(n) sürer. **Seviye sayısı log n**, her seviyede toplam iş **n** → **O(n log n)** (merge sort). Tek yarıya inen + sabit iş (**T(n) = T(n/2) + 1**) → **O(log n)** (ikili arama). Genel kural için **master teoremi** bilinir.`),
        Q("sik-6", 3, "Karşılaştırmasız sıralamalar (counting/radix sort) nedir? Ne zaman kullanılır?",
`Elemanları karşılaştırmak yerine **değer aralığını/basamakları** kullanır. **Counting sort**: küçük tamsayı aralığında **O(n + k)**. **Radix sort**: basamak basamak sıralama, **O(d·(n + k))**. Karşılaştırma tabanlı sıralamaların alt sınırı **O(n log n)**'dir; bunlar bu sınırı **veri kısıtlarıyla** aşar.`),
      ],
    },
  ],
};
