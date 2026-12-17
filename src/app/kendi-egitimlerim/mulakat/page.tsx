import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Briefcase, CalendarClock, CheckCircle2 } from "lucide-react";
import { INTERVIEW_LEARN_MODULES, INTERVIEW_TOPICS, staticKey, topicQuestionCount } from "@/lib/interview";
import { loadInterviewState } from "@/lib/interview/server";

export const dynamic = "force-dynamic";

const PLAN = [
  { min: 25, title: "Mendix temelleri", text: "Platform, domain model, microflow–nanoflow farkı, güvenlik katmanları. 'Temel' seviyeli soruları kart modunda çalış." },
  { min: 20, title: "İş analisti çekirdeği", text: "Gereksinim türleri, user story + kabul kriteri, MoSCoW, BPMN, UAT. Bir user story'yi sesli yazmayı dene." },
  { min: 15, title: "Senaryo soruları", text: "Mendix → 'Senaryo / vaka soruları'. Sipariş modelini kâğıda çiz ve sesli anlat." },
  { min: 10, title: "SQL ve API hızlı tekrar", text: "JOIN türleri, WHERE/HAVING, HTTP kodları, REST–SOAP." },
  { min: 20, title: "Yazılım temelleri (arkadaş notlarından)", text: "OOP–polimorfizm, SDLC, JavaScript–TypeScript farkı, React nedir, map/filter, event loop (tek iş parçacığı), sıralama algoritmaları ve ağaç/heap. Her konuda 'Temel' seviyeli soruları kart modunda geç." },
  { min: 15, title: "Kendini tanıt + STAR", text: "60-90 saniyelik tanıtımını sesli prova et; 2 STAR hikâyesi hazırla. Mülakatçıya soracağın 2 soruyu seç." },
];

export default async function MulakatPage() {
  const state = await loadInterviewState();
  const topics = INTERVIEW_TOPICS.map((t) => {
    const fixedKeys = t.categories.flatMap((c) => c.questions.map((q) => staticKey(t.id, q.id)));
    const customKeys = state.custom.filter((c) => c.topicId === t.id).map((c) => `custom:${c.id}`);
    const keys = [...fixedKeys, ...customKeys];
    const known = keys.filter((k) => state.progress[k]?.status === "known").length;
    const review = keys.filter((k) => state.progress[k]?.status === "review").length;
    return { t, total: topicQuestionCount(t) + customKeys.length, known, review, custom: customKeys.length };
  });
  const groups = [...new Set(topics.map((t) => t.t.group))].map((title) => ({ title, items: topics.filter((t) => t.t.group === title) }));
  const totalMin = PLAN.reduce((n, p) => n + p.min, 0);

  return (
    <div className="agro flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Link href="/kendi-egitimlerim" className="ag-btn ag-btn-outline w-fit"><ArrowLeft size={14} /> Kendi Eğitimlerim</Link>
        <span className="ag-tag w-fit"><span className="ag-dot" /> <Briefcase size={12} /> Teknik Mülakatlar</span>
        <h1 className="ag-title">Mülakata hazırlık</h1>
        <p className="max-w-2xl text-sm ag-muted">
          Her soruda önce kendi cümlelerinle cevap ver, sonra &quot;Cevabı göster&quot; ile örnek cevaba bak. Bildiklerini &quot;Biliyorum&quot;,
          zorlandıklarını &quot;Tekrar çalış&quot; olarak işaretle. Kendi sorularını ve notlarını da ekleyebilirsin.
        </p>
        {state.degraded && <p role="alert" className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Veritabanına şu an ulaşılamıyor: sorular açılır ama ilerleme kaydedilmeyebilir.</p>}
      </header>

      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-3" aria-label={group.title}>
          <h2 className="text-lg font-medium">{group.title}</h2>
          <div className="grid gap-4 md:grid-cols-2">
        {group.items.map(({ t, total, known, review, custom }) => {
          const pct = total ? Math.round((known / total) * 100) : 0;
          return (
            <div key={t.id} className="ag-stat min-h-[13rem]">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-xl font-medium">{t.title}</h2>
                <Link href={`/kendi-egitimlerim/mulakat/${t.id}`} className="ag-icon-btn" aria-label={`${t.title} çalış`}><ArrowUpRight size={14} /></Link>
              </div>
              <p className="text-sm ag-muted">{t.description}</p>
              <div className="mt-auto flex flex-col gap-2">
                <div className="ag-progress"><span style={{ width: `${pct}%` }} /></div>
                <p className="text-xs ag-muted"><strong className="text-[var(--ag-ink)]">%{pct}</strong> · {known}/{total} biliniyor · {review} tekrar{custom > 0 ? ` · ${custom} kendi sorun` : ""}</p>
                {INTERVIEW_LEARN_MODULES[t.id] && (
                  <ol className="flex flex-col gap-1.5 rounded-xl bg-white/60 p-3 text-sm">
                    <li><Link href={`/kendi-egitimlerim/${INTERVIEW_LEARN_MODULES[t.id].moduleId}`} className="font-medium underline">1 · Anlatım ve alıştırmalar</Link> <span className="ag-muted">— her konu için ders, etkileşimli sorular ve alıştırmalar</span></li>
                    <li><Link href={`/kendi-egitimlerim/mulakat/${t.id}`} className="font-medium underline">2 · Soru-cevap çalışması</Link> <span className="ag-muted">— sözlü anlatma, kart modu, notlar</span></li>
                    <li><Link href={`/kendi-egitimlerim/${INTERVIEW_LEARN_MODULES[t.id].moduleId}/test/${INTERVIEW_LEARN_MODULES[t.id].finalUnitId}${t.id === "ik-testleri" ? "?sure=30" : ""}`} className="font-medium underline">{t.id === "ik-testleri" ? "3 · Süreli örnek test (30 dk)" : "3 · Soru çöz: karma deneme"}</Link> <span className="ag-muted">— en sonda pekiştir (konu denemeleri ders sayfalarında)</span></li>
                    {t.id === "ik-testleri" && (
                      <>
                        <li><Link href="/kendi-egitimlerim/ik-testleri/kisilik" className="font-medium underline">4 · Kişilik envanteri denemesi</Link> <span className="ag-muted">— 50 madde, sonuçta profil ve tutarlılık</span></li>
                        <li><Link href="/kendi-egitimlerim/ik-testleri" className="font-medium underline">Tüm İK test alanları (tek sayfada)</Link></li>
                      </>
                    )}
                  </ol>
                )}
                <div className="flex flex-wrap gap-2">
                  <Link href={`/kendi-egitimlerim/mulakat/${t.id}`} className="ag-btn ag-btn-dark">Çalış</Link>
                  <Link href={`/kendi-egitimlerim/mulakat/${t.id}?mod=kart`} className="ag-btn ag-btn-outline">Kart modu</Link>
                  {review > 0 && <Link href={`/kendi-egitimlerim/mulakat/${t.id}?filtre=tekrar`} className="ag-btn ag-btn-outline">Tekrarlar ({review})</Link>}
                </div>
              </div>
            </div>
          );
        })}
          </div>
        </section>
      ))}

      <section className="ag-panel flex flex-col gap-2 text-sm" aria-label="Kaynaklar">
        <h2 className="font-medium">Sorular nereden derlendi?</h2>
        <p className="ag-muted">
          Her konudaki <strong>&quot;İnternette sık sorulanlar&quot;</strong> kategorisi, birden çok hazırlık sayfasında tekrar eden sorulardan derlendi
          (Mendix: igmguru, MindMajix, ACTE, JavaInUse; iş analizi: Simplilearn, TestGorilla, Guru99, DataCamp, Internshala, Robert Half;
          JavaScript, React, OOP, Java, SDLC ve veri yapıları: DEV Community, Simplilearn, DataCamp, InterviewBit, GUVI ve benzeri hazırlık sayfaları). Cevapları kendi cümlelerimle yazdım; sayfaları birebir kopyalamadım.
          Bu sayfalar <strong>resmî kaynak değil</strong>, genel hazırlık içeriğidir: kritik ayrıntıları Mendix dokümantasyonuyla karşılaştır.
          Gerçek aday deneyimi sayfalarına (Glassdoor, Kariyer.net) erişilemediği için o kaynaklardan soru eklenmedi.
        </p>
      </section>

      <section className="ag-panel flex flex-col gap-3">
        <h2 className="flex items-center gap-2 font-medium"><CalendarClock size={16} /> Bu akşam için ~{totalMin} dakikalık çalışma planı</h2>
        <ol className="flex flex-col gap-2 text-sm">
          {PLAN.map((p, i) => (
            <li key={p.title} className="flex gap-3">
              <span className="w-6 shrink-0 text-right tabular-nums ag-muted">{i + 1}.</span>
              <span><strong>{p.title}</strong> <span className="ag-muted">({p.min} dk)</span> — {p.text}</span>
            </li>
          ))}
        </ol>
        <p className="flex items-center gap-2 text-xs ag-muted"><CheckCircle2 size={13} /> Uyumadan önce son 10 dakikayı yalnızca &quot;Tekrar&quot; olarak işaretlediklerine ayır; yeterince uyu.</p>
      </section>
    </div>
  );
}
