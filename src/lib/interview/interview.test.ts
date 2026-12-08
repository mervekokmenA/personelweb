import test from "node:test";
import assert from "node:assert/strict";
import { INTERVIEW_TOPICS, allStaticKeys, topicQuestionCount } from "./index";
import { customIdOf, isStaticKey } from "./keys";

test("her konuda soru kimlikleri benzersiz, anahtarlar çakışmaz", () => {
  const total = INTERVIEW_TOPICS.reduce((n, t) => n + topicQuestionCount(t), 0);
  assert.equal(allStaticKeys().size, total);
  for (const t of INTERVIEW_TOPICS) {
    const ids = t.categories.flatMap((c) => c.questions.map((q) => q.id));
    assert.equal(new Set(ids).size, ids.length, `${t.id}: tekrarlayan soru kimliği`);
  }
});

test("her soru ve cevap dolu, seviye geçerli, kod blokları dengeli", () => {
  for (const t of INTERVIEW_TOPICS) {
    for (const c of t.categories) {
      assert.ok(c.questions.length > 0, `${t.id}/${c.id} boş kategori`);
      for (const q of c.questions) {
        const where = `${t.id}/${q.id}`;
        assert.ok(q.q.trim().length > 5, `${where}: soru kısa`);
        assert.ok(q.a.trim().length > 20, `${where}: cevap kısa`);
        assert.ok([1, 2, 3].includes(q.level), `${where}: seviye`);
        assert.ok(!q.a.includes("¦") && !q.q.includes("¦"), `${where}: ¦ işareti kalmış`);
        assert.equal((q.a.match(/```/g) ?? []).length % 2, 0, `${where}: kod bloğu kapanmamış`);
        assert.ok(!/\$\{/.test(q.a), `${where}: şablon ifadesi kalmış`);
      }
    }
  }
});

test("soru anahtarı doğrulaması", () => {
  assert.ok(isStaticKey("mendix/domain-1"));
  assert.ok(!isStaticKey("mendix/yok-1"));
  assert.ok(!isStaticKey("../../etc/passwd"));
  assert.equal(customIdOf("custom:cmx123abc"), "cmx123abc");
  assert.equal(customIdOf("custom:../x"), null);
  assert.equal(customIdOf("mendix/domain-1"), null);
});

test("içerik hacmi: dokuz konu, en az 250 soru; konu kimlikleri DB kısıtına uyar", () => {
  assert.equal(INTERVIEW_TOPICS.length, 9);
  assert.ok(INTERVIEW_TOPICS.reduce((n, t) => n + topicQuestionCount(t), 0) >= 250);
  for (const t of INTERVIEW_TOPICS) assert.match(t.id, /^[a-z0-9-]{1,40}$/); // CustomInterviewQuestion_topic_check ile aynı
  assert.equal(new Set(INTERVIEW_TOPICS.map((t) => t.id)).size, INTERVIEW_TOPICS.length);
});
