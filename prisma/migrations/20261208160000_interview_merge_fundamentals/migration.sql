-- "Yazılım Temelleri" tek programda birleştirildi (OOP/SDLC, JavaScript, React, Java, Veri Yapıları).
-- Eski soru anahtarları yeni anahtara taşınır: "javascript/temel-1" -> "yazilim-temelleri/javascript-temel-1".
-- Yalnızca anahtarlar güncellenir; durum ve notlar korunur.
UPDATE "InterviewProgress"
SET "questionKey" = 'yazilim-temelleri/' || replace("questionKey", '/', '-')
WHERE "questionKey" ~ '^(oop-sdlc|javascript|react|java|veri-yapilari)/';

UPDATE "CustomInterviewQuestion"
SET "topicId" = 'yazilim-temelleri'
WHERE "topicId" IN ('oop-sdlc', 'javascript', 'react', 'java', 'veri-yapilari');
