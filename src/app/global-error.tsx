"use client";

/** Kök düzen bile çizilemediğinde son çare ekranı (kendi html/body'sini içermek zorundadır). */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="tr">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#e9efe9", color: "#141a15", margin: 0 }}>
        <div style={{ maxWidth: 420, margin: "0 auto", padding: "96px 16px", textAlign: "center" }}>
          <h1 style={{ fontSize: 24, fontWeight: 600 }}>Uygulama açılamadı</h1>
          <p style={{ fontSize: 14, opacity: 0.7 }}>Beklenmeyen bir hata oluştu. Sayfayı yenilemeyi dene.</p>
          <button onClick={reset} style={{ marginTop: 12, padding: "8px 16px", borderRadius: 12, background: "#000", color: "#fff", border: 0, fontSize: 14, cursor: "pointer" }}>
            Tekrar dene
          </button>
          {error.digest && <p style={{ fontSize: 11, opacity: 0.6 }}>Hata kodu: {error.digest}</p>}
        </div>
      </body>
    </html>
  );
}
