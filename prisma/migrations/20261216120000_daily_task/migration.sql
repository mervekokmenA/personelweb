-- Günlük işler (ana sayfa kutusu). Yeni tablo; mevcut veriye dokunmaz.
CREATE TABLE "DailyTask" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "done" BOOLEAN NOT NULL DEFAULT false,
    "doneAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DailyTask_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "DailyTask_day_check" CHECK ("day" ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
    CONSTRAINT "DailyTask_title_check" CHECK (char_length(btrim("title")) BETWEEN 1 AND 200),
    CONSTRAINT "DailyTask_done_check" CHECK ("done" OR "doneAt" IS NULL)
);

CREATE INDEX "DailyTask_day_createdAt_idx" ON "DailyTask"("day", "createdAt");
