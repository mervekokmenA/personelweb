-- CreateTable
CREATE TABLE "InterviewProgress" (
    "id" TEXT NOT NULL,
    "questionKey" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'review',
    "note" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InterviewProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CustomInterviewQuestion" (
    "id" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'Kendi sorularım',
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CustomInterviewQuestion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "InterviewProgress_questionKey_key" ON "InterviewProgress"("questionKey");

-- CreateIndex
CREATE INDEX "CustomInterviewQuestion_topicId_createdAt_idx" ON "CustomInterviewQuestion"("topicId", "createdAt");


-- Veri bütünlüğü kısıtları (uygulama doğrulaması atlansa bile geçersiz değer girmesin)
ALTER TABLE "InterviewProgress"
  ADD CONSTRAINT "InterviewProgress_status_check" CHECK ("status" IN ('known', 'review')),
  ADD CONSTRAINT "InterviewProgress_lengths_check" CHECK (char_length("questionKey") <= 100 AND char_length("note") <= 4000);

ALTER TABLE "CustomInterviewQuestion"
  ADD CONSTRAINT "CustomInterviewQuestion_topic_check" CHECK ("topicId" IN ('mendix', 'analist', 'sql-api', 'davranissal')),
  ADD CONSTRAINT "CustomInterviewQuestion_lengths_check" CHECK (
    char_length("question") BETWEEN 1 AND 500 AND char_length("answer") <= 8000 AND char_length("category") BETWEEN 1 AND 80
  );
