@AGENTS.md

## Kod geliştirme kalite kuralı (kalıcı, kullanıcı isteği)

Bu projede her kod geliştirmesinde şunlar **mutlaka** bulunmalı; eksik görürsen aynı değişiklikte tamamla:

1. **Uygun veri modeli:** Prisma şemasında doğru tipler, ilişkiler, indeksler ve varsayılanlar; geçersiz değeri engelleyen DB kısıtları (`CHECK`/unique). Şema değişikliği = `prisma/migrations/` altında migration + canlı Neon'a **yalnızca ekleme yapan** SQL (mevcut veriyi bozma; önce mevcut satırları denetle).
2. **Güvenlik katmanı:** Sunucu eylemleri ve API'ler girdiye güvenmez — `src/lib/validation.ts` ile kimlik, uzunluk, aralık, izinli değer ve URL şeması doğrula; oturum/yetki (`src/proxy.ts`, `src/lib/site-auth.ts`) atlanmasın; gizli bilgi (bağlantı dizesi, parola) koda/çıktıya yazılmaz; kullanıcıdan gelen metin/URL'ler güvenli işlenir (`javascript:` şeması yok, HTML kaçışı).
3. **Hata yönetimi:** Beklenen hatalar (ağ, DB, doğrulama) yakalanır, kullanıcıya Türkçe ve anlaşılır mesaj verilir, ayrıntı (yığın/SQL) sızdırılmaz, sunucuda `console.error` ile günlüğe yazılır; kullanıcı verisi hata durumunda kaybolmamalı (ör. Yazılarım yerel taslağı). Sayfa düzeyi hatalar `src/app/error.tsx`, `global-error.tsx`, `not-found.tsx` ile karşılanır.
4. **Doğrulama:** Yeni mantık için `npm test` (node:test + tsx) altına test ekle; `tsc --noEmit` ve `eslint` temiz olmalı; mümkünse tarayıcıda dene.

Zip (React + Java) sürümü yalnızca kullanıcı "güncelle" dediğinde yenilenir.
