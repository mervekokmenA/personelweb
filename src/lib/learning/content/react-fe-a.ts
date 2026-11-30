import type { ModuleContent } from "./types";
import { lessonBody as L } from "./md";

type Bodies = ModuleContent["bodies"];

export const reactFeBodiesA: Bodies = {
  "fe-internet": L(
    `## Bir adres yazdığında ne olur?

1. **DNS**: ¦ornek.com¦ → IP adresi (ör. ¦203.0.113.10¦). Tarayıcı, işletim sistemi ve DNS sağlayıcısı önbelleklerine bakar.
2. **TCP/QUIC bağlantısı**: İstemci–sunucu arasında bağlantı kurulur. HTTP/3, QUIC (UDP üstünde) kullanır.
3. **TLS el sıkışması**: HTTPS'te sertifika doğrulanır, şifreleme anahtarları üretilir.
4. **HTTP isteği**: ¦GET /urunler HTTP/1.1¦ + başlıklar (¦Host¦, ¦Accept¦, ¦Cookie¦).
5. **Yanıt**: durum kodu + başlıklar + gövde (HTML). Tarayıcı HTML'i okurken CSS/JS/görsel için yeni istekler başlatır.

~~~mermaid Bir adres yazıldığında olanlar
sequenceDiagram
  participant T as Tarayıcı
  participant D as DNS
  participant S as Sunucu
  T->>D: ornek.com nedir?
  D-->>T: 203.0.113.10
  T->>S: bağlantı + TLS el sıkışması
  T->>S: GET /urunler
  S-->>T: 200 OK + HTML
  T->>S: CSS, JS, görseller için yeni istekler
~~~

## HTTP'nin iskeleti

| Parça | Örnek | Anlamı |
|---|---|---|
| Yöntem | ¦GET¦, ¦POST¦, ¦PATCH¦, ¦DELETE¦ | Ne yapılmak isteniyor |
| Durum kodu | ¦200¦, ¦301¦, ¦404¦, ¦500¦ | 2xx başarı, 3xx yönlendirme, 4xx istemci hatası, 5xx sunucu hatası |
| Önemli başlıklar | ¦Content-Type¦, ¦Cache-Control¦, ¦Set-Cookie¦ | Biçim, önbellek, oturum |

## CDN
Statik dosyaları kullanıcıya yakın sunuculardan verir; gecikmeyi (latency) azaltır. Vercel gibi platformlar bunu otomatik yapar.

## Kendini sına

~~~quiz
DNS ne işe yarar?
- Sayfayı şifreler
- CSS'i derler
- Çerezleri siler
+ Alan adını IP adresine çevirir
~~~

~~~quiz
HTTP durum kodu 404 neyi ifade eder?
- Sunucu hatası
- Yönlendirme
- Başarılı kayıt
+ İstenen kaynak bulunamadı
~~~

~~~quiz
CDN'in temel faydası nedir?
- Veritabanını yedeklemek
- Kodu derlemek
+ Statik içeriği kullanıcıya yakın sunuculardan vererek gecikmeyi azaltmak
- Şifre saklamak
~~~

~~~reveal
Tarayıcıya bir adres yazdığında HTML ekrana gelene kadar hangi adımlar olur? Sırayla say.
--- cevap
DNS çözümleme → bağlantı kurma (HTTPS'te TLS el sıkışması) → HTTP isteği → sunucudan yanıt (HTML) → tarayıcı HTML'i işlerken CSS/JS/görsel için yeni istekler yapar → render.
~~~

## Alıştırma
1. DevTools → Network sekmesini aç, bir siteyi yenile. Bir isteğin **Headers** ve **Timing** bölümünü incele; DNS/bağlantı/TLS/ilk bayt (TTFB) sürelerini bul.
2. ¦curl -I https://example.com¦ ile yalnızca başlıkları görüntüle.
3. Aynı dosyanın ikinci yüklemede neden ¦304¦ veya "disk cache" gösterdiğini ¦Cache-Control¦ başlığına bakarak açıkla.`,
    `**Kaynak:** [MDN — HTTP'ye Genel Bakış](https://developer.mozilla.org/en-US/docs/Web/HTTP). Süreç adımları MDN'nin "Web nasıl çalışır" anlatımıyla uyumlu bir özettir; HTTP/3'ün QUIC kullanması standart bilgidir.`
  ),
  "fe-tarayici": L(
    `## Render hattı (kritik render yolu)

~~~text
HTML  → ayrıştır → DOM
CSS   → ayrıştır → CSSOM
DOM + CSSOM → Render Tree → Layout (yerleşim) → Paint (boyama) → Composite (katman birleştirme)
~~~

~~~mermaid Tarayıcı render hattı
flowchart LR
  H["HTML"] --> DOM["DOM"]
  C["CSS"] --> CSSOM["CSSOM"]
  DOM --> RT["Render Tree"]
  CSSOM --> RT
  RT --> L["Layout<br/>yerleşim"]
  L --> P["Paint<br/>boyama"]
  P --> CO["Composite<br/>katmanlar"]
~~~

- **Render-engelleyici kaynaklar**: ¦<head>¦ içindeki CSS ve senkron ¦<script>¦ sayfanın ilk çizimini geciktirir. Çözüm: kritik CSS'i küçük tut, script'lere ¦defer¦ veya ¦type="module"¦ ekle.
- **JavaScript** DOM'u değiştirdiğinde tarayıcı gerekirse yeniden layout/paint yapar.
- **Layout thrashing**: Döngüde önce ölçüp (¦offsetHeight¦) sonra yazmak (¦style.height¦) her turda zorla yerleşim hesaplatır. Önce hepsini oku, sonra yaz.
- **Ucuz animasyon**: ¦transform¦ ve ¦opacity¦ çoğunlukla yalnızca composite aşamasını etkiler; ¦width/top¦ animasyonu layout tetikler.

## React'le bağlantı
React sanal bir ağaç kurar, farkı hesaplar ve DOM'u küçük parçalar halinde günceller. Yine de her güncelleme sonunda tarayıcı bu hattı çalıştırır; ağır bileşen ağaçları ve büyük DOM (binlerce düğüm) yavaşlığın tipik nedenidir.

## Kendini sına

~~~quiz
Render hattının doğru sırası hangisidir?
- Paint → layout → DOM
- Composite → DOM → CSSOM
+ DOM + CSSOM → render tree → layout → paint → composite
- JS → CSS → HTML
~~~

~~~quiz
Layout thrashing nedir?
- CSS dosyasının silinmesi
+ Döngüde ölçüp yazmanın yerleşimi tekrar tekrar hesaplatması
- Görsel sıkıştırma
- Önbellek temizliği
~~~

~~~quiz
Render-engelleyici kaynakları azaltmak için script'lere ne eklenir?
+ defer (veya type=module)
- async=false
- hidden
- block
~~~

## Alıştırma
1. DevTools → Performance sekmesinde kısa bir kayıt al; "Recalculate Style", "Layout", "Paint" bloklarını bul.
2. Bir kutuyu önce ¦left¦, sonra ¦transform: translateX¦ ile animasyonla; Performance'ta farkı karşılaştır.`,
    `**Kaynak:** [MDN — Kritik render yolu](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path) ve [web.dev — Web'de render etme](https://web.dev/articles/rendering-on-the-web). Hat adımları ve render-engelleyici kaynak kavramı bu kaynaklarla uyumludur.`
  ),
  "fe-arac": L(
    `## Editör: VS Code ayarları
- **Biçimlendirici**: Prettier ile "kaydederken biçimlendir"; **linter**: ESLint (React/Next kuralları hazır gelir).
- Yararlı kısayollar: ¦Ctrl/Cmd+P¦ dosya aç, ¦Ctrl/Cmd+Shift+P¦ komut paleti, ¦F2¦ sembol yeniden adlandır, ¦Alt+↑/↓¦ satır taşı.

## DevTools sekmeleri
| Sekme | Ne için? |
|---|---|
| Elements | DOM/CSS'i canlı incele ve değiştir |
| Console | Hata/log, hızlı deneme |
| Network | İstekler, boyut, süre, önbellek |
| Performance | Render/JS maliyeti |
| Application | Çerez, localStorage, service worker |
| Lighthouse | Performans/erişilebilirlik raporu |

## Terminal: günlük komutlar
¦cd¦, ¦ls¦, ¦mkdir¦, ¦cat¦, ¦grep¦, ¦npm run dev¦, ¦git status¦.

## Git: en sık 10 komut
¦git status¦, ¦git add -p¦, ¦git commit -m "..."¦, ¦git switch -c dal¦, ¦git log --oneline¦, ¦git diff¦, ¦git pull --rebase¦, ¦git push¦, ¦git stash¦, ¦git restore¦.

Ayrıntı için ana müfredattaki **Git akışı, PR ve kod incelemesi** dersine bak.

## Kendini sına

~~~quiz
DevTools'ta ağ isteklerinin süresini ve boyutunu gösteren sekme hangisidir?
- Elements
- Console
+ Network
- Application
~~~

~~~quiz
Sık kullanılan bir Git komutu olarak, değişikliklerden önce neyi görmek için git status çalıştırırsın?
- Sunucunun hızını
- CSS hatalarını
- Paket sürümlerini
+ Hangi dosyaların değiştiğini ve sahneye alındığını
~~~

## Alıştırma
Bir repoyu klonla, dal aç, tek satır değiştir, anlamlı bir commit mesajı yaz (¦fix(ui): buton odak çerçevesi¦) ve geçmişte nasıl göründüğünü ¦git log --oneline¦ ile kontrol et.`,
    `**Kaynaklar:** [Pro Git](https://git-scm.com/book/tr/v2), [Chrome DevTools](https://developer.chrome.com/docs/devtools). Komutlar Pro Git'teki standart komutlardır.`
  ),
  "fe-renk": L(
    `## Renk kuramı

- **Renk çarkı**: Birincil/ikincil renkler; tamamlayıcı (karşıt), benzer (komşu) ve üçlü (triad) uyumlar.
- **HSL** web'de düşünmeyi kolaylaştırır: ¦hsl(220 70% 50%)¦ → ton (hue), doygunluk (saturation), açıklık (lightness). Bir rengin açık/koyu tonlarını yalnızca açıklığı değiştirerek üretirsin.
- **Palet kuralı**: 1 marka rengi + 1 vurgu + nötr gri ölçeği (9–10 ton) + durum renkleri (başarı, uyarı, hata). Fazla renk, tutarsız arayüz demektir.
- **60-30-10**: %60 nötr zemin, %30 ikincil, %10 vurgu.

~~~demo h=190 HSL ile tek bir tonun açıklık basamakları
<style>
.s{display:flex;border-radius:10px;overflow:hidden}
.s div{flex:1;height:64px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px;font:11px ui-monospace,monospace}
.l{font-size:12px;color:#555;margin:0 0 6px}
</style>
<p class="l">hsl(220 80% L%) — L: 95 → 15</p>
<div class="s">
<div style="background:hsl(220 80% 95%);color:#222">95</div><div style="background:hsl(220 80% 85%);color:#222">85</div>
<div style="background:hsl(220 80% 75%);color:#222">75</div><div style="background:hsl(220 80% 65%);color:#222">65</div>
<div style="background:hsl(220 80% 55%);color:#fff">55</div><div style="background:hsl(220 80% 45%);color:#fff">45</div>
<div style="background:hsl(220 80% 35%);color:#fff">35</div><div style="background:hsl(220 80% 25%);color:#fff">25</div>
<div style="background:hsl(220 80% 15%);color:#fff">15</div></div>
<p class="l" style="margin-top:12px">Tamamlayıcı (karşıt) renk: ton + 180°</p>
<div class="s"><div style="background:hsl(220 80% 50%);color:#fff">220°</div><div style="background:hsl(40 80% 50%);color:#222">40°</div></div>
~~~

## Erişilebilir kontrast (WCAG)
| Metin | Asgari kontrast (AA) |
|---|---|
| Normal metin | 4,5 : 1 |
| Büyük metin (≈24px veya 19px kalın) | 3 : 1 |
| Arayüz bileşenleri/ikonlar | 3 : 1 |

Yalnızca renkle bilgi verme (ör. kırmızı = hata); ikon veya metin ekle. Karanlık temada saf siyah/beyaz yerine hafif tonlar yorgunluğu azaltır.

## CSS'te tema
~~~css
:root { --bg: hsl(0 0% 100%); --fg: hsl(222 20% 12%); --brand: hsl(220 80% 48%); }
@media (prefers-color-scheme: dark) {
  :root { --bg: hsl(222 20% 10%); --fg: hsl(0 0% 94%); --brand: hsl(220 90% 66%); }
}
~~~

## Kendini sına

~~~quiz
Normal boyutlu metin için WCAG AA asgari kontrast oranı nedir?
+ 4,5 : 1
- 2 : 1
- 3 : 1
- 7 : 1 (AA için zorunlu)
~~~

~~~quiz
Hatayı yalnızca kırmızı renkle göstermek neden yetersizdir?
- Kırmızı yasaktır
- Performansı düşürür
+ Renk körü kullanıcılar fark edemeyebilir; ikon veya metin de gerekir
- SEO'yu bozar
~~~

~~~exercise js Kontrast oranı
--- başlangıç
// WCAG göreli parlaklık ve kontrast oranı. Renkler [r, g, b] (0-255).
function parlaklik([r, g, b]) {
  // Her kanalı c/255 yap; c <= 0.03928 ise c/12.92, değilse ((c + 0.055) / 1.055) ** 2.4
  // L = 0.2126*R + 0.7152*G + 0.0722*B
}
function kontrast(a, b) {
  // (açık + 0.05) / (koyu + 0.05)
}
--- test
test("siyah-beyaz 21", () => assert.equal(Math.round(kontrast([0,0,0],[255,255,255])), 21));
test("sıra önemsiz", () => assert.equal(kontrast([255,255,255],[0,0,0]), kontrast([0,0,0],[255,255,255])));
test("aynı renk 1", () => assert.equal(kontrast([120,120,120],[120,120,120]), 1));
test("gri #777 beyazda ≈ 4.48", () => assert.equal(kontrast([119,119,119],[255,255,255]).toFixed(2), "4.48"));
--- ipucu
Önce parlaklik'i yaz; kontrast'ta iki parlaklığı karşılaştırıp büyüğünü bölünene koy (Math.max / Math.min).
--- çözüm
function parlaklik([r, g, b]) {
  const f = (c) => { c = c / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function kontrast(a, b) {
  const l1 = parlaklik(a), l2 = parlaklik(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
~~~

## Alıştırma
Kendi projen için palet üret; tüm metin/zemin çiftlerini WebAIM kontrast denetleyicisiyle doğrula ve tabloya yaz.`,
    `**Kaynaklar:** [WebAIM kontrast denetleyici](https://webaim.org/resources/contrastchecker/), WCAG 2.x başarı ölçütü 1.4.3 (metin için 4,5:1; büyük metin için 3:1) ve 1.4.11 (arayüz bileşenleri için 3:1). 60-30-10 pratik bir tasarım kuralıdır, standart değildir.`
  ),
  "fe-tipo": L(
    `## Temel kavramlar
- **Font ailesi**: Serif (tırnaklı, uzun metinde klasik), sans-serif (arayüzde yaygın), monospace (kod).
- **Tip ölçeği**: Boyutları rastgele değil oranla seç: ¦12 · 14 · 16 · 20 · 24 · 32 · 48¦ gibi. Gövde metni genelde **16px** (¦1rem¦).
- **Satır yüksekliği**: Gövdede ¦1.5–1.7¦; başlıklarda ¦1.1–1.3¦.
- **Satır uzunluğu**: Paragrafta yaklaşık **45–75 karakter** okunabilirlik için iyidir (¦max-width: 65ch¦).
- **Ağırlık**: Hiyerarşiyi boyut kadar kalınlık ve renk de kurar; en fazla 2–3 ağırlık kullan.

~~~demo h=250 Tip ölçeği: boyut ve satır yüksekliği ile hiyerarşi
<div style="font-family:system-ui,sans-serif">
<div style="font-size:32px;line-height:1.15;font-weight:700">Başlık 32px</div>
<div style="font-size:24px;line-height:1.25;font-weight:600;margin-top:6px">Alt başlık 24px</div>
<div style="font-size:20px;line-height:1.3;margin-top:6px">Büyük metin 20px</div>
<div style="font-size:16px;line-height:1.6;margin-top:6px;max-width:42ch">Gövde metni 16px, satır yüksekliği 1,6 ve en fazla ~65 karakterlik satır uzunluğu okumayı kolaylaştırır.</div>
<div style="font-size:12px;line-height:1.5;margin-top:6px;color:#666">Küçük not 12px</div>
</div>
~~~

## Web fontları
~~~css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-display: swap;
}
body { font-family: Inter, system-ui, sans-serif; font-size: 1rem; line-height: 1.6; }
~~~
- ¦font-display: swap¦ metnin font inmeden de görünmesini sağlar; ama yerleşim kaymasına yol açabilir (CLS). Next.js'te ¦next/font¦ bunu otomatik yönetir.
- ¦system-ui¦ yığını yüklemesiz ve hızlıdır.

## Akıcı (fluid) tipografi
~~~css
h1 { font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem); }
~~~

## Kendini sına

~~~quiz
Paragraf okunabilirliği için yaklaşık ideal satır uzunluğu nedir?
- 10–20 karakter
- 120–150 karakter
- Fark etmez
+ 45–75 karakter
~~~

~~~quiz
font-display: swap neyi sağlar?
- Fontu şifreler
+ Font inmeden de metnin yedek fontla görünmesini
- Sayfayı hızlandırmaz
- Fontu kalın yapar
~~~

## Alıştırma
Bir makale sayfasını yalnızca tipografiyle (renk ve görsel olmadan) okunaklı hale getir: ölçek, satır yüksekliği, satır uzunluğu. Önce/sonra ekran görüntüsü al.`,
    `**Kaynaklar:** [MDN — Metin biçimlendirme](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling), [Material Design tipografi](https://m3.material.io/styles/typography/overview). Karakter aralığı ve satır yüksekliği değerleri yaygın pratik önerilerdir; kesin kural değildir.`
  ),
  "fe-uxui": L(
    `## UX ≠ UI
- **UX (kullanıcı deneyimi)**: Kullanıcı hedefine kolay, hızlı, hatasız ulaşıyor mu?
- **UI (arayüz)**: Düğmeler, renkler, yerleşim — görünen yüz.

## Nielsen'in 10 kullanılabilirlik sezgisi (kısaca)
1. Sistem durumunun görünürlüğü (yükleniyor, kaydedildi)
2. Sistem ile gerçek dünya uyumu (kullanıcının dili)
3. Kullanıcı kontrolü ve özgürlüğü (geri al, iptal)
4. Tutarlılık ve standartlar
5. Hata önleme
6. Hatırlamak yerine tanıma
7. Esneklik ve kullanım verimi (kısayollar)
8. Estetik ve minimal tasarım
9. Kullanıcıların hataları tanıması, teşhis etmesi ve düzeltmesi
10. Yardım ve dokümantasyon

## Geliştirici için pratik kurallar
- **Hiyerarşi**: Önemli olan büyük/koyu/yakın; önemsiz olan küçük/soluk. Her ekranda tek bir birincil eylem.
- **Boşluk**: 4 veya 8 px tabanlı aralık ölçeği; gruplanan şeyler birbirine yakın, gruplar arası daha geniş.
- **Bileşen durumları**: varsayılan, hover, odak, aktif, devre dışı, yükleniyor, hata, boş. Çoğu amatör arayüz yalnızca varsayılanı tasarlar.
- **Dokunma hedefi**: Mobilde etkileşimli öğeler en az ~44×44 px (WCAG 2.2 AA için 24×24 px asgari).

## Tasarımdan koda
Figma'da **Auto Layout** = Flexbox, **Variables/Styles** = CSS değişkenleri/tasarım belirteçleri (tokens), **Component/Variant** = React bileşeni + prop. Tasarımcıyla ortak sözlük kur: aynı isimlerle token ve bileşen.

## Kendini sına

~~~quiz
Nielsen'in sezgilerinden 'sistem durumunun görünürlüğü' ne demektir?
+ Kullanıcıya ne olduğunu (yükleniyor, kaydedildi) bildirmek
- Tüm kodu göstermek
- Renkleri sabit tutmak
- Reklam göstermek
~~~

~~~quiz
Bir bileşeni tasarlarken hangi durumları düşünmelisin?
- Yalnızca varsayılan
+ Varsayılan, hover, odak, devre dışı, yükleniyor, hata ve boş durum
- Yalnızca hover
- Sadece mobil
~~~

~~~reveal
Bir giriş formu için kaç farklı durum tasarlanmalı? Birkaçını say.
--- cevap
En az: boş, odakta, dolu, hatalı (doğrulama), gönderiliyor, başarılı, sunucu hatası, devre dışı. Hepsinin tasarlanması 'sadece mutlu yol' tasarımlarından daha dayanıklı arayüz üretir.
~~~

## Alıştırma
Bir giriş formunun 8 durumunu (boş, odakta, dolu, hatalı, gönderiliyor, başarılı, sunucu hatası, devre dışı) çiz ve kodla.`,
    `**Kaynaklar:** [Nielsen Norman Group — 10 kullanılabilirlik sezgisi](https://www.nngroup.com/articles/ten-usability-heuristics/), [Refactoring UI](https://www.refactoringui.com). Hedef boyutu: Apple/Material önerileri (≈44/48 px) ve WCAG 2.2 "Target Size (Minimum)" 24×24 px ölçütü.`
  ),
  "fe-css-mimari": L(
    `## Sorun: CSS global ve çakışır
Büyük projede aynı sınıf adı, özgüllük (specificity) savaşları ve silinemeyen "ölü" CSS birikir. Çözüm: **isimlendirme kuralı** veya **kapsamlı stil**.

## BEM (Block__Element--Modifier)
~~~css
.kart { }                 /* blok */
.kart__baslik { }         /* eleman */
.kart--vurgulu { }        /* değiştirici */
~~~
- Yalnızca sınıf seçicisi kullan, iç içe seçici yazma → düşük ve düz özgüllük.

## OOCSS (Nesne Yönelimli CSS)
- **Yapıyı görünümden ayır**: ¦.buton¦ (yapı) + ¦.buton-birincil¦ (görünüm).
- **Kabı içerikten ayır**: Bileşen, bulunduğu yere bağımlı olmasın.

## Diğer yaklaşımlar
| Yaklaşım | Fikir | Not |
|---|---|---|
| **CSS Modules** | Dosya bazlı kapsam, sınıf adları derlemede benzersiz olur | Next.js'te yerleşik (¦*.module.css¦) |
| **Utility-first (Tailwind)** | Küçük, tek amaçlı sınıflar | Tasarım belirteçleri ile tutarlılık |
| **Cascade Layers** | ¦@layer¦ ile kaskad sırasını açıkça belirle | Üçüncü taraf CSS'i ezmek kolaylaşır |
| **Özel özellikler** | ¦--renk¦ değişkenleri | Tema ve token için temel |

~~~demo h=170 Özgüllük: hangi kural kazanır?
<style>
p{font-size:15px;margin:8px 0}
p{color:gray}               /* etiket: en düşük */
.x{color:royalblue}         /* sınıf */
#y{color:crimson}           /* id */
</style>
<p>Etiket seçici → gri</p>
<p class="x">Sınıf seçici → mavi (etiketi yener)</p>
<p class="x" id="y">id seçici → kırmızı (sınıfı yener)</p>
<p class="x" id="y" style="color:seagreen">inline stil → yeşil (hepsini yener)</p>
~~~

## Özgüllük kuralları
¦inline > #id > .sınıf/[öznitelik]/:sözde-sınıf > etiket¦. ¦!important¦ son çaredir; kullandıysan neden gerektiğini yorumla.

## Kendini sına

~~~quiz
BEM'de 'kart başlığı' elemanı nasıl adlandırılır?
- kart-baslik-kart
- KartBaslik()
- #kart baslik
+ kart__baslik
~~~

~~~quiz
CSS Modules'ün sağladığı temel fayda nedir?
- CSS'i JavaScript'e çevirir
- Animasyonları hızlandırır
- Tema değiştirir
+ Dosya bazlı kapsam: sınıf adı çakışmalarını önler
~~~

~~~quiz
Özgüllük sıralaması (yüksekten düşüğe) hangisidir?
- etiket > sınıf > id
+ inline > id > sınıf > etiket
- sınıf > inline > id
- id > etiket > inline
~~~

## Alıştırma
Aynı kart bileşenini (1) BEM, (2) CSS Modules, (3) Tailwind ile yaz; avantaj/dezavantajları üç cümleyle karşılaştır.`,
    `**Kaynaklar:** [BEM](https://getbem.com/introduction/), [MDN — CSS](https://developer.mozilla.org/en-US/docs/Web/CSS), [web.dev — CSS](https://web.dev/learn/css). OOCSS ilkeleri (yapı/görünüm ayrımı, kap/içerik ayrımı) Nicole Sullivan'ın önerisidir.`
  ),
  "fe-cssinjs": L(
    `## CSS-in-JS nedir?
Stilleri JavaScript/TypeScript içinde, bileşenle birlikte yazma: **styled-components**, **Emotion**, **vanilla-extract**, **Panda CSS**, **Linaria**.

~~~tsx
const Dugme = styled.button<{ $birincil?: boolean }>(
  "padding: .5rem 1rem; border-radius: .5rem;" +
  "background: var(--gri);"
);
~~~
(Gerçek sözdizimi kütüphaneye göre değişir; kavram: stil = bileşenin parçası.)

## Artılar ve eksiler
| | Artı | Eksi |
|---|---|---|
| **Çalışma zamanlı** (styled-components, Emotion) | Prop'a göre dinamik stil, kapsam otomatik | Tarayıcıda ek JS ve hesaplama maliyeti |
| **Sıfır çalışma zamanlı** (vanilla-extract, Panda, Linaria) | Derleme zamanında CSS çıkar, hızlı | Kurulum/derleyici bağımlılığı |
| **Utility (Tailwind)** | Çalışma zamanı maliyeti yok, token tutarlılığı | Uzun sınıf listeleri |

## React Server Components ile uyum
Çalışma zamanlı CSS-in-JS kütüphaneleri çoğunlukla React context/hook'a dayanır; **Server Components'te doğrudan kullanılamaz** ve istemci sınırı gerektirir. Next.js 16 dokümanı bu konuda ayrı bir rehber sunar (¦css-in-js¦). Yeni projelerde CSS Modules, Tailwind veya sıfır çalışma zamanlı çözüm daha az sürtünme yaratır.

## Karar rehberi
- Prop'a bağlı çok dinamik stil + istemci ağırlıklı uygulama → styled-components/Emotion kabul edilebilir.
- App Router + sunucu bileşenleri ağırlıklı → CSS Modules/Tailwind/sıfır çalışma zamanlı.

## Kendini sına

~~~quiz
Çalışma zamanlı CSS-in-JS kütüphaneleri Server Components ile neden sorun yaşar?
- CSS desteklemezler
- TypeScript yoktur
- Çok yavaş derlenirler
+ Context/hook'a dayandıkları için istemci sınırı gerektirir
~~~

~~~quiz
Hangisi sıfır çalışma zamanlı bir yaklaşımdır?
+ vanilla-extract
- styled-components
- Emotion
- inline style
~~~

## Alıştırma
Bir "Rozet" bileşenini hem CSS Modules hem Tailwind ile yaz; ¦variant="basari|uyari|hata"¦ prop'unu ikisinde de uygula.`,
    `**Kaynaklar:** [styled-components](https://styled-components.com/docs), [Emotion](https://emotion.sh/docs/introduction), [Tailwind](https://tailwindcss.com/docs); Next.js dokümanında "CSS-in-JS" ve "CSS" sayfaları (¦node_modules/next/dist/docs/01-app/02-guides/css-in-js.md¦, ¦01-getting-started/11-css.md¦). Kütüphanelerin RSC desteği hızla değişir; kurulumdan önce güncel dokümanı kontrol et.`
  ),
  "fe-react-ts": L(
    `Bu ders köprüdür; ayrıntılar ana müfredatta (Ünite 2 ve 3).

## Tipli bileşen
~~~tsx
type KartProps = {
  baslik: string;
  etiket?: string;
  onSec?: (id: string) => void;
  children: React.ReactNode;
};

export function Kart({ baslik, etiket, onSec, children }: KartProps) {
  return <section aria-label={baslik}>{children}</section>;
}
~~~

## State ve olaylar
~~~tsx
const [urunler, setUrunler] = useState<Urun[]>([]);
function onChange(e: React.ChangeEvent<HTMLInputElement>) { setAd(e.target.value); }
~~~

## Generic bileşen
~~~tsx
type TabloProps<T extends { id: string }> = { satirlar: T[]; kolonlar: { baslik: string; goster: (s: T) => React.ReactNode }[] };
export function Tablo<T extends { id: string }>({ satirlar, kolonlar }: TabloProps<T>) { /* ... */ }
~~~

## Hook'lar hatırlatma
¦useState¦, ¦useReducer¦ (karmaşık durum), ¦useEffect¦ (yalnızca dış sistemle senkron), ¦useMemo/useCallback¦ (ölç, sonra kullan), ¦useRef¦, ¦useContext¦, ¦useId¦, React 19'da ¦use¦ ve ¦useActionState¦.

## Bu izdeki sonraki dersler ne ekliyor?
Vue ve Angular'ı React ile eşleştirerek öğrenirsin: aynı kavramlar (bileşen, durum, yönlendirme, bağımlılık yönetimi) farklı isimlerle.

## Kendini sına

~~~quiz
React'te bir butonun onClick olay tipi için doğru kalıp hangisidir?
- Event
- string
- HTMLElement[]
+ React.MouseEvent<HTMLButtonElement>
~~~

~~~quiz
Generic bileşen neden yazılır?
+ Farklı veri tipleriyle tip güvenliğini koruyarak yeniden kullanılabilmesi için
- Daha hızlı render için
- CSS için
- Test için
~~~

## Alıştırma
Ana müfredattaki ürün tablosunu ¦Tablo<T>¦ generic bileşenine dönüştür.`,
    `**Kaynaklar:** [React — React'te Düşünmek](https://react.dev/learn/thinking-in-react), [TypeScript El Kitabı](https://www.typescriptlang.org/docs/handbook/intro.html). ¦use¦ ve ¦useActionState¦ React 19 API'leridir.`
  ),
  "fe-vue": L(
    `## Vue 3 kavram haritası (React karşılıklarıyla)

| Vue | React karşılığı |
|---|---|
| Tek dosya bileşeni (¦.vue¦: template + script + style) | JSX bileşen dosyası |
| ¦ref()¦, ¦reactive()¦ | ¦useState¦ (ama değişim **doğrudan** atamayla) |
| ¦computed()¦ | ¦useMemo¦ / render sırasında hesap |
| ¦watch()¦ / ¦watchEffect()¦ | ¦useEffect¦ |
| ¦props¦ / ¦emit¦ | props / geri çağırma prop'ları |
| ¦v-if¦, ¦v-for¦, ¦v-model¦ | ¦&&¦, ¦map¦, kontrollü input |
| Vue Router | React Router / Next.js yönlendirmesi |
| Pinia (eski: Vuex) | Zustand / Context |

## Örnek (Composition API, ¦<script setup>¦)
~~~vue
<script setup lang="ts">
import { ref, computed } from "vue";
const adet = ref(0);
const cift = computed(() => adet.value * 2);
</script>

<template>
  <button @click="adet++">{{ adet }} (çift: {{ cift }})</button>
</template>
~~~

## Fark: reaktivite
Vue, değeri değiştirdiğinde hangi bileşenin kullandığını **izleyerek** (proxy) günceller; React ise state değişince bileşeni yeniden çalıştırır ve farkı hesaplar. Bu yüzden Vue'da bağımlılık dizisi yazmazsın.

## Vuex → Pinia
Resmi öneri artık **Pinia**'dır; mutation kavramı yoktur, TypeScript desteği daha iyidir. Eski projelerde Vuex görebilirsin.

## Kendini sına

~~~quiz
Vue'da ¦ref()¦ React'te en çok neye karşılık gelir?
- useContext
- useRouter
+ useState
- React.memo
~~~

~~~quiz
Vue için resmi önerilen durum yönetimi kütüphanesi hangisidir?
+ Pinia
- Redux
- MobX
- Recoil
~~~

## Alıştırma
Sayaç + yapılacaklar listesini Vue 3 ile yaz, sonra aynısını React ile; kod uzunluğunu ve zihinsel modeli kıyasla.`,
    `**Kaynaklar:** [Vue.js Rehberi](https://vuejs.org/guide/introduction.html), [Vue Router](https://router.vuejs.org), [Pinia](https://pinia.vuejs.org). Pinia'nın resmi durum yönetimi önerisi olması Vue dokümanlarında belirtilmiştir. Eşleştirme tablosu öğrenme kolaylığı için yaklaşık karşılıklardır; birebir aynı değildir.`
  ),
  "fe-angular": L(
    `## Angular'ın felsefesi
Tam donanımlı, görüşlü (opinionated) bir framework: yönlendirme, form, HTTP, bağımlılık enjeksiyonu, test aracı hazır gelir. **TypeScript zorunludur.** Büyük kurumsal ekiplerde yaygındır.

## Kavram eşleştirme

| Angular | React/Next karşılığı |
|---|---|
| Component (sınıf + şablon) | Fonksiyon bileşen |
| NgModule / standalone component | ES modülü (¦import/export¦) |
| Servis + **Dependency Injection** | Modül fonksiyonları, Context |
| Directive (¦*ngIf¦, ¦*ngFor¦, yeni: ¦@if¦, ¦@for¦) | ¦&&¦, ¦map¦ |
| Pipe (¦date¦, ¦currency¦) | Biçimleyici fonksiyon / ¦Intl¦ |
| RxJS Observable | Promise + TanStack Query (akış gerekirse RxJS) |
| Reactive Forms | React Hook Form + Zod |
| Router + lazy loading | Next.js dosya tabanlı rota + dinamik import |
| Jasmine + Karma | Jest/Vitest + Testing Library |

## Bağımlılık enjeksiyonu (DI)
Bileşen, ihtiyaç duyduğu servisi kendisi üretmez; framework **verir**. Test sırasında sahte (mock) servis vermek kolaylaşır:

~~~ts
@Injectable({ providedIn: "root" })
export class UrunServisi {
  constructor(private http: HttpClient) {}
  listele() { return this.http.get<Urun[]>("/api/urunler"); }
}
~~~

## RxJS'e kısa giriş
Observable = zamanla gelen değerler akışı. ¦map¦, ¦filter¦, ¦switchMap¦ (yeni istek eskisini iptal eder) gibi operatörlerle birleştirilir. Arama kutusu (debounce + iptal) örneğinde parlar.

## Kendini sına

~~~quiz
Angular'da bağımlılık enjeksiyonu neyi sağlar?
- Stilleri global yapmayı
+ Bileşenin ihtiyaç duyduğu servisin framework tarafından verilmesini
- Sunucuda render etmeyi
- Veritabanı bağlamayı
~~~

~~~quiz
Angular'da zamanla gelen değer akışlarını yönetmek için yaygın kütüphane hangisidir?
- Axios
- Lodash
+ RxJS
- Express
~~~

~~~quiz
TypeScript hangi frameworkte zorunludur?
+ Angular
- React
- Vue
- jQuery
~~~

## Alıştırma
Angular CLI ile ¦ng new¦ yapıp tek bileşen + tek servis yaz; ardından aynı ekranı React'te kur ve DI'nin React'teki karşılığının ne olduğunu not et.`,
    `**Kaynaklar:** [Angular dokümantasyonu](https://angular.dev), [RxJS](https://rxjs.dev). Angular'ın yeni kontrol akışı sözdizimi (¦@if¦, ¦@for¦) ve standalone bileşenler güncel sürümlerde standarttır; eski ¦*ngIf¦ ve NgModule projelerde hâlâ görülür.`
  ),
  "fe-npm": L(
    `## package.json
~~~json
{
  "name": "uygulama",
  "scripts": { "dev": "next dev", "build": "next build", "test": "vitest" },
  "dependencies": { "next": "^16.0.0" },
  "devDependencies": { "typescript": "^5.0.0" }
}
~~~
- **dependencies**: çalışma zamanında gerekir; **devDependencies**: yalnızca geliştirme/derleme.

## Semver (anlamsal sürümleme): MAJOR.MINOR.PATCH
- **PATCH**: hata düzeltmesi, **MINOR**: geriye uyumlu özellik, **MAJOR**: kırıcı değişiklik.
- ¦^1.4.2¦ → ¦1.x.x¦ (MAJOR sabit), ¦~1.4.2¦ → ¦1.4.x¦, ¦1.4.2¦ → tam sürüm.

## Kilit dosyası (lockfile)
¦package-lock.json¦ / ¦yarn.lock¦ / ¦pnpm-lock.yaml¦: **tam** sürüm ağacını sabitler. Repoya eklenir; CI'da ¦npm ci¦ kullan (kilit dosyasına birebir uyar, hızlıdır).

## npm, Yarn, pnpm
| | Not |
|---|---|
| **npm** | Node ile gelir, varsayılan |
| **Yarn** | Workspaces ve Plug'n'Play gibi özellikleri ile bilinir |
| **pnpm** | Disk tasarrufu (içerik adreslemeli ortak depo), sıkı bağımlılık yapısı |

## Güvenlik ve bakım
- ¦npm audit¦ ile bilinen açıkları denetle; körü körüne ¦--force¦ kullanma.
- Bir paket eklemeden önce: son yayın tarihi, indirme sayısı, bakımcı sayısı, lisans, boyut (bundlephobia benzeri araçlar).
- ¦npx¦ ile tek seferlik komut çalıştır; yerel olmayan kodu çalıştırmadan önce kaynağını sorgula.

## Kendini sına

~~~quiz
¦^1.4.2¦ sürüm aralığı neyi kabul eder?
- Yalnızca 1.4.2
+ 1.x.x (ana sürüm sabit, 1.4.2 ve üstü)
- 2.x.x
- Herhangi bir sürüm
~~~

~~~quiz
CI'da bağımlılık kurulumu için hangisi tercih edilir?
+ npm ci
- npm install --force
- npm update
- npm audit fix --force
~~~

~~~exercise js Semver uyumluluğu
--- başlangıç
// '^' aralığını kontrol et: ^1.4.2 → 1.4.2 ve üzeri, ama ana sürüm aynı (1.x.x)
function uyumluMu(aralik, surum) {
  // aralik "^1.4.2" biçiminde, surum "1.5.0" biçiminde
}
--- test
test("minor yükseltme uyumlu", () => assert.equal(uyumluMu("^1.4.2", "1.5.0"), true));
test("aynı sürüm uyumlu", () => assert.equal(uyumluMu("^1.4.2", "1.4.2"), true));
test("daha eski patch uyumsuz", () => assert.equal(uyumluMu("^1.4.2", "1.4.1"), false));
test("major yükseltme uyumsuz", () => assert.equal(uyumluMu("^1.4.2", "2.0.0"), false));
--- ipucu
Sürümleri split('.').map(Number) ile böl; ana sürüm eşit mi, ve [minor, patch] ikilisi alt sınırdan küçük değil mi kontrol et.
--- çözüm
function uyumluMu(aralik, surum) {
  const [a1, a2, a3] = aralik.slice(1).split(".").map(Number);
  const [s1, s2, s3] = surum.split(".").map(Number);
  if (s1 !== a1) return false;
  return s2 > a2 || (s2 === a2 && s3 >= a3);
}
~~~

## Alıştırma
Yeni bir projede ¦npm ls¦ ile bağımlılık ağacına bak; bir bağımlılığın neden kurulduğunu ¦npm explain <paket>¦ ile bul.`,
    `**Kaynaklar:** [npm dokümantasyonu](https://docs.npmjs.com), [Semantic Versioning](https://semver.org/lang/tr/). ¦npm ci¦, ¦npm audit¦, ¦npm explain¦ resmi npm komutlarıdır.`
  ),
  "fe-bundler": L(
    `## Neden paketleyici (bundler)?
Tarayıcıya yüzlerce modül dosyası yerine **optimize edilmiş birkaç paket** (bundle) göndermek; TypeScript/JSX'i dönüştürmek; CSS/görsel işlemek; kullanılmayan kodu atmak.

## Ana araçlar

| Araç | Rol |
|---|---|
| **Webpack** | Yapılandırılabilir, loader/plugin ekosistemi; eski/ kurumsal projelerde yaygın |
| **Babel** | Yeni JS/JSX/TS sözdizimini eski hedeflere **dönüştürür** (transpile) |
| **Vite** | Geliştirmede yerel ES modülleri + hızlı HMR; üretimde Rollup/Rolldown tabanlı paketleme |
| **SWC** | Rust ile yazılmış hızlı derleyici (Babel alternatifi) |
| **Turbopack** | Next.js'in Rust tabanlı paketleyicisi; Next.js 16'da varsayılan |

~~~mermaid Paketleyici bağımlılık grafiğini tek pakete dönüştürür
flowchart LR
  E["index.tsx<br/>giriş noktası"] --> A["App.tsx"]
  A --> B["Sayfa.tsx"]
  A --> C["util.ts"]
  B --> D["react"]
  B --> F["stil.css"]
  E & A & B & C & D & F --> P["main.[hash].js<br/>main.[hash].css"]
~~~

## Kavramlar
- **Giriş noktası (entry)** ve **bağımlılık grafiği**.
- **Tree shaking**: Kullanılmayan ES modülü dışa aktarımlarını çıkarma; ¦import { a } from "lib"¦ ve yan etkisiz paketler gerekir.
- **Code splitting**: Dinamik ¦import()¦ ile ayrı parçalar (chunk).
- **Source map**: Paketlenmiş kodun hatasını özgün satıra eşler.
- **Hedef tarayıcılar**: ¦browserslist¦ ile hangi sözdiziminin dönüştürüleceği belirlenir.

## Minimal Webpack fikri
~~~js
module.exports = {
  entry: "./src/index.tsx",
  module: { rules: [{ test: /\\.tsx?$/, use: "babel-loader" }] },
  output: { filename: "[name].[contenthash].js" },
};
~~~
¦contenthash¦ dosya adına içerik özeti ekler → uzun süreli önbellek.

## Pratikte
Yeni projede çoğunlukla bunu kendin yapılandırmazsın: Next.js (Turbopack/SWC) veya Vite hazır gelir. Yine de bir hatada "paketleyici ne yapıyor?" sorusunu cevaplayabilmen beklenir.

## Kendini sına

~~~quiz
Tree shaking nedir?
+ Kullanılmayan dışa aktarımların paketten çıkarılması
- Klasörleri ağaç yapısında dizmek
- Test koşturmak
- Görsel sıkıştırmak
~~~

~~~quiz
Babel'in ana işlevi nedir?
- Veritabanı sorgulamak
+ Yeni sözdizimini hedef tarayıcıların anladığı koda dönüştürmek (transpile)
- CSS yazmak
- Sunucu kurmak
~~~

~~~quiz
Next.js 16'da geliştirme için varsayılan paketleyici hangisidir?
- Webpack
- Parcel
+ Turbopack
- Rollup
~~~

## Alıştırma
Next.js veya Vite projesinde üretim derlemesi al; çıktıdaki paket boyutlarını ve parça (chunk) sayısını incele.`,
    `**Kaynaklar:** [Webpack kavramları](https://webpack.js.org/concepts/), [Babel](https://babeljs.io/docs/), [Vite rehberi](https://vite.dev/guide/). Turbopack'in Next.js 16'da varsayılan olması bu repodaki Next.js dokümanında ve sürüm notlarında yer alır; doğrulamak için ¦node_modules/next/dist/docs¦ içinde "turbopack" ara.`
  ),
};
