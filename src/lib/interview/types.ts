/** Teknik mülakat çalışma içeriği. Metinler kodda tutulur; çalışma durumu ve kendi sorular veritabanındadır. */
export interface InterviewQuestion {
  id: string;
  q: string;
  /** Örnek yanıt (mini Markdown: **kalın**, - liste, ¦¦¦sql kod bloğu ¦¦¦). */
  a: string;
  /** İsteğe bağlı mülakat ipucu: nasıl anlatılmalı, hangi tuzağa dikkat edilmeli. */
  tip?: string;
  /** 1 temel · 2 orta · 3 ileri */
  level: 1 | 2 | 3;
}

export interface InterviewCategory {
  id: string;
  title: string;
  /** Büyük konuların içinde alan (örn. React, Java); çalışma ekranında alan filtresi için. */
  area?: string;
  questions: InterviewQuestion[];
}

export interface InterviewTopic {
  id: string;
  /** Özet sayfasında konuları gruplamak için başlık. */
  group: string;
  title: string;
  description: string;
  categories: InterviewCategory[];
}

/** Kısa yazım için: sorular tek satırda tanımlanır. */
export const Q = (id: string, level: 1 | 2 | 3, q: string, a: string, tip?: string): InterviewQuestion => ({ id, level, q, a: a.trim(), tip });
