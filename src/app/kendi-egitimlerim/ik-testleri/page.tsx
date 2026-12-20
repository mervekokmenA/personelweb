import Link from "next/link";
import { ArrowLeft, BookOpenCheck, Brain, ClipboardList, Languages, Timer } from "lucide-react";

const M = "/kendi-egitimlerim/ek-ik-testleri";

const AREAS = [
  { icon: BookOpenCheck, title: "Genel yetenek testi", text: "Sayısal, tablo-grafik, sözel ve soyut kavrama: yöntem, çözümlü örnekler, konu denemeleri.", links: [
    { href: `${M}/k1`, label: "Süreç ve taktikler", lesson: "ik-genel" },
    { href: `${M}/k2`, label: "Sayısal", lesson: "ik-sayisal", test: "k2" },
    { href: `${M}/k3`, label: "Tablo-grafik", lesson: "ik-tablo", test: "k3" },
    { href: `${M}/k4`, label: "Sözel", lesson: "ik-sozel", test: "k4" },
    { href: `${M}/k5`, label: "Soyut ve mantık", lesson: "ik-soyut", test: "k5" },
  ] },
  { icon: Languages, title: "İngilizce testi", text: "Dil bilgisi, kelime, iş İngilizcesi ve okuduğunu anlama (CEFR B1–B2 odaklı).", links: [{ href: `${M}/k6`, label: "İngilizce", lesson: "ik-ingilizce", test: "k6" }] },
  { icon: Brain, title: "Kişilik envanteri", text: "Nasıl çalışır, tutarlılık, dürüst yaklaşım ve iki biçimde (katılma derecesi ve zorunlu seçim) etkileşimli deneme.", links: [{ href: `${M}/k7`, label: "Anlatım", lesson: "ik-kisilik", test: "k7" }] },
] as const;

export default function IkTestleriPage() {
  return (
    <div className="agro flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Link href="/kendi-egitimlerim/mulakat" className="ag-btn ag-btn-outline w-fit"><ArrowLeft size={14} /> Mülakata hazırlık</Link>
        <span className="ag-tag w-fit"><span className="ag-dot" /> <ClipboardList size={12} /> Mülakatlar</span>
        <h1 className="ag-title">İK Değerlendirme Testleri</h1>
        <p className="max-w-2xl text-sm ag-muted">
          İşe alım sürecinde gelen <strong>değerlendirme (ölçme) testi</strong>, <strong>İngilizce testi</strong> ve <strong>kişilik envanteri</strong> için çalışma ve örnek test alanı.
          Önce anlatımı çalış, sonra konu denemelerini çöz; en sonda <strong>süreli karma örnek test</strong> ile pekiştir. Buradaki sorular özgün alıştırmalardır; gerçek test soruları değildir.
        </p>
      </header>

      <section className="ag-panel flex flex-col gap-3" aria-label="Önerilen sıra">
        <h2 className="font-medium">Önerilen çalışma sırası</h2>
        <ol className="flex flex-col gap-2 text-sm">
          <li><strong>1 ·</strong> <Link href={`${M}/ik-genel`} className="underline">Süreç, kurallar ve taktikler</Link> <span className="ag-muted">(15 dk)</span></li>
          <li><strong>2 ·</strong> Sayısal → Tablo-grafik → Sözel → Soyut dersleri, her birinin sonunda konu denemesi <span className="ag-muted">(~2 saat)</span></li>
          <li><strong>3 ·</strong> İngilizce dersi + denemesi <span className="ag-muted">(~45 dk)</span></li>
          <li><strong>4 ·</strong> <Link href="/kendi-egitimlerim/ik-testleri/kisilik" className="underline">Kişilik envanteri denemesi</Link> <span className="ag-muted">(~10 dk)</span></li>
          <li><strong>5 ·</strong> Süreli karma örnek test (aşağıda) <span className="ag-muted">(30 dk)</span></li>
        </ol>
      </section>

      <section className="grid gap-4 md:grid-cols-3" aria-label="Alanlar">
        {AREAS.map((a) => (
          <div key={a.title} className="ag-stat">
            <h2 className="flex items-center gap-2 text-lg font-medium"><a.icon size={18} /> {a.title}</h2>
            <p className="text-sm ag-muted">{a.text}</p>
            <ul className="mt-auto flex flex-col gap-1.5 text-sm">
              {a.links.map((l) => (
                <li key={l.label} className="flex flex-wrap items-center gap-x-3">
                  <Link href={`${M}/${l.lesson}`} className="font-medium underline">{l.label}</Link>
                  {"test" in l && l.test && <Link href={`${M}/test/${l.test}`} className="text-xs underline ag-muted">konu denemesi</Link>}
                </li>
              ))}
              {a.title === "Kişilik envanteri" && <li><Link href="/kendi-egitimlerim/ik-testleri/kisilik" className="ag-btn ag-btn-dark">Envanter denemesini başlat</Link></li>}
            </ul>
          </div>
        ))}
      </section>

      <section className="ag-panel flex flex-col gap-3" aria-label="Örnek test">
        <h2 className="flex items-center gap-2 font-medium"><Timer size={16} /> Örnek değerlendirme testi (karma, 32 soru)</h2>
        <p className="text-sm ag-muted">Sayısal, tablo, sözel, soyut ve İngilizce alanlarından karışık sorular. Süre dolunca test otomatik kontrol edilir; boş bıraktıkların yanlış sayılır. Yanlışların &quot;Yanlışlarım&quot; listesine eklenir.</p>
        <div className="flex flex-wrap gap-2">
          {[20, 30, 45].map((t) => <Link key={t} href={`${M}/test/k8?sure=${t}`} className="ag-btn ag-btn-dark">{t} dk ile çöz</Link>)}
          <Link href={`${M}/test/k8`} className="ag-btn ag-btn-outline">Süresiz çöz</Link>
        </div>
      </section>

      <section className="ag-panel flex flex-col gap-2 text-sm" aria-label="Kaynaklar">
        <h2 className="font-medium">Gerçek örnekler ve kaynaklar</h2>
        <p className="ag-muted">Platformların gerçek test soruları gizlidir ve herkese açık yayımlanmaz; aşağıdakiler test türlerini ve benzer formatta alıştırmaları gösterir.</p>
        <ul className="ag-ul list-disc pl-5">
          <li><a className="underline" href="https://www.hrpeak.com/genel-yetenek-testleri/" target="_blank" rel="noreferrer noopener">HRPeak — Genel yetenek testleri (resmî tanıtım)</a></li>
          <li><a className="underline" href="https://www.hrpeak.com/dil-testleri/" target="_blank" rel="noreferrer noopener">HRPeak — Dil testleri</a></li>
          <li><a className="underline" href="https://www.hrpeak.com/kisilik-envanteri/" target="_blank" rel="noreferrer noopener">HRPeak — Kişilik envanteri</a></li>
          <li><a className="underline" href="https://www.hrpeak.com/sinav-bilgilendirme/" target="_blank" rel="noreferrer noopener">HRPeak — Sınav bilgilendirme ve kurallar</a></li>
          <li><a className="underline" href="https://jobcannon.io/tr/tests/cognitive-aptitude" target="_blank" rel="noreferrer noopener">JobCannon — Ücretsiz bilişsel yetenek denemesi (Türkçe)</a></li>
          <li><a className="underline" href="https://ahaslides.com/tr/blog/aptitude-test-for-interview/" target="_blank" rel="noreferrer noopener">AhaSlides — Mülakat için yetenek testi, örnek sorular (Türkçe)</a></li>
          <li><a className="underline" href="https://jobcannon.io/tr/tests/korn-ferry-practice-test" target="_blank" rel="noreferrer noopener">JobCannon — Korn Ferry tarzı sayısal alıştırma (Türkçe)</a></li>
          <li><a className="underline" href="https://www.shldirect.com/tr/practice-tests" target="_blank" rel="noreferrer noopener">SHL — resmî alıştırma testleri (tam test İngilizce)</a></li>
          <li><a className="underline" href="https://www.practiceaptitudetests.com/testing-publishers/kenexa/" target="_blank" rel="noreferrer noopener">Kenexa — ücretsiz 10 soruluk örnek (İngilizce)</a></li>
          <li><a className="underline" href="https://www.cambridgeenglish.org/tr/exams-and-tests/Linguaskill/information-for-employers" target="_blank" rel="noreferrer noopener">Cambridge Linguaskill — işverenlerin kullandığı İngilizce testi, ücretsiz örnekler</a></li>
          <li><a className="underline" href="https://www.pearson.com/languages/test-takers/versant-by-pearson" target="_blank" rel="noreferrer noopener">Pearson Versant — konuşma/dinleme testi, ücretsiz demo</a></li>
          <li><a className="underline" href="https://www.britishcouncil.in/exam/englishscore" target="_blank" rel="noreferrer noopener">British Council EnglishScore — okuma, dinleme, dilbilgisi, kelime</a></li>
          <li><a className="underline" href="https://jobcannon.io/tr/tests/english-proficiency" target="_blank" rel="noreferrer noopener">JobCannon — İngilizce CEFR düzey testi (40 soru, Türkçe arayüz)</a></li>
          <li><a className="underline" href="https://www.efset.org/" target="_blank" rel="noreferrer noopener">EF SET — ücretsiz İngilizce düzey testi</a></li>
          <li><a className="underline" href="https://www.bbc.co.uk/learningenglish" target="_blank" rel="noreferrer noopener">BBC Learning English — dinleme ve gramer çalışması</a></li>
          <li><a className="underline" href="https://ipip.ori.org/" target="_blank" rel="noreferrer noopener">IPIP — kişilik madde havuzu (kamuya açık)</a></li>
        </ul>
      </section>
    </div>
  );
}
