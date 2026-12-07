-- Veri bütünlüğü: uygulama doğrulamasının atladığı bir yol olsa bile veritabanı geçersiz değer kabul etmesin.
-- Yalnızca kısıt ekler (mevcut satırlar önceden denetlendi, hiçbiri ihlal etmiyor); veri değişmez.
ALTER TABLE "Writing"
  ADD CONSTRAINT "Writing_pages_check" CHECK ("pages" >= 1),
  ADD CONSTRAINT "Writing_counts_check" CHECK ("words" >= 0 AND "sentences" >= 0 AND "goalValue" >= 0),
  ADD CONSTRAINT "Writing_goalType_check" CHECK ("goalType" IN ('', 'pages', 'sentences', 'words')),
  ADD CONSTRAINT "Writing_pageSize_check" CHECK ("pageSize" IN ('A4', 'A5', 'A6', 'B5', 'LETTER', 'LEGAL')),
  ADD CONSTRAINT "Writing_lengths_check" CHECK (char_length("title") <= 200 AND char_length("note") <= 2000 AND char_length("content") <= 3000000);

ALTER TABLE "LifeItem"
  ADD CONSTRAINT "LifeItem_kind_check" CHECK ("kind" IN ('routine', 'goal', 'dream'));
