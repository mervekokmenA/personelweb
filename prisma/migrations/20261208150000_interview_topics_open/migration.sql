-- Mülakat konuları artık kodda tanımlı ve çoğalıyor: veritabanı kısıtı sabit liste yerine biçimi doğrular
-- (geçerli konu kimliği uygulama tarafında, kodda tanımlı konularla denetlenir). Mevcut satırlar uyumludur.
ALTER TABLE "CustomInterviewQuestion" DROP CONSTRAINT "CustomInterviewQuestion_topic_check";
ALTER TABLE "CustomInterviewQuestion" ADD CONSTRAINT "CustomInterviewQuestion_topic_check" CHECK ("topicId" ~ '^[a-z0-9-]{1,40}$');
