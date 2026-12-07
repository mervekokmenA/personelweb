import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import { toDateInputValue } from "@/lib/date";

export const dynamic = "force-dynamic";

/**
 * Kişisel verilerin tam yedeğini JSON olarak indirir. Bu uygulamanın
 * Neon dışında ayrı bir yedekleme mekanizması yok — bu route, kullanıcının
 * kendi verisini istediği an dışa alabilmesi için var.
 */
async function buildBackup() {
  if (!hasDatabaseUrl) {
    return new Response(JSON.stringify({ error: "Veritabanı bağlı değil." }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  const [
    appSettings,
    focusAreas,
    focusAreaItemCompletions,
    routineTemplates,
    routineCompletions,
    timeBlocks,
    todoItems,
    journalNotes,
    contentIdeas,
    trainings,
    trainingNotes,
    weightEntries,
    periodEntries,
    laserSessions,
    habits,
    habitCompletions,
    readingLogs,
    readingTargetChanges,
    generalTasks,
    generalTaskLogs,
    learningProgress,
    learningEdits,
    quizAttempts,
    quizMistakes,
    studyCardStates,
    langCardStates,
    langReviewLogs,
    lifeItems,
    lifeRoutineChecks,
    writings,
  ] = await Promise.all([
    prisma.appSettings.findMany(),
    prisma.focusArea.findMany(),
    prisma.focusAreaItemCompletion.findMany(),
    prisma.routineTemplate.findMany(),
    prisma.routineCompletion.findMany(),
    prisma.timeBlock.findMany(),
    prisma.todoItem.findMany(),
    prisma.journalNote.findMany(),
    prisma.contentIdea.findMany(),
    prisma.training.findMany(),
    prisma.trainingNote.findMany(),
    prisma.weightEntry.findMany(),
    prisma.periodEntry.findMany(),
    prisma.laserSession.findMany(),
    prisma.habit.findMany(),
    prisma.habitCompletion.findMany(),
    prisma.readingLog.findMany(),
    prisma.readingTargetChange.findMany(),
    prisma.generalTask.findMany(),
    prisma.generalTaskLog.findMany(),
    prisma.learningProgress.findMany(),
    prisma.learningEdit.findMany(),
    prisma.quizAttempt.findMany(),
    prisma.quizMistake.findMany(),
    prisma.studyCardState.findMany(),
    prisma.langCardState.findMany(),
    prisma.langReviewLog.findMany(),
    prisma.lifeItem.findMany(),
    prisma.lifeRoutineCheck.findMany(),
    prisma.writing.findMany(),
  ]);

  const backup = {
    exportedAt: new Date().toISOString(),
    appSettings,
    focusAreas,
    focusAreaItemCompletions,
    routineTemplates,
    routineCompletions,
    timeBlocks,
    todoItems,
    journalNotes,
    contentIdeas,
    trainings,
    trainingNotes,
    weightEntries,
    periodEntries,
    laserSessions,
    habits,
    habitCompletions,
    readingLogs,
    readingTargetChanges,
    generalTasks,
    generalTaskLogs,
    learningProgress,
    learningEdits,
    quizAttempts,
    quizMistakes,
    studyCardStates,
    langCardStates,
    langReviewLogs,
    lifeItems,
    lifeRoutineChecks,
    writings,
  };

  const filename = `kisisel-panel-yedek-${toDateInputValue(new Date())}.json`;

  return new Response(JSON.stringify(backup, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function GET() {
  try {
    return await buildBackup();
  } catch (e) {
    console.error("[yedek] oluşturulamadı", e instanceof Error ? e.message : e);
    return new Response(JSON.stringify({ error: "Yedek şu an oluşturulamadı." }), {
      status: 500,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
}
