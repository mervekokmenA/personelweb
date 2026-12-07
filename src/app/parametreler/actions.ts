"use server";

import { prisma } from "@/lib/prisma";
import { todayKey } from "@/lib/date";
import { revalidatePath } from "next/cache";
import { intIn } from "@/lib/validation";

export async function updateReadingTarget(formData: FormData) {
  const dailyReadingPageTarget = intIn(formData.get("dailyReadingPageTarget"), 1, 10000);
  if (dailyReadingPageTarget === null) return;

  await prisma.appSettings.upsert({
    where: { id: "singleton" },
    update: { dailyReadingPageTarget },
    create: { id: "singleton", dailyReadingPageTarget },
  });

  // Hedef değişikliği geçmişi etkilemesin — bugünden itibaren geçerli olacak
  // yeni bir kayıt olarak tutulur (borç hesabı geçmiş günlerde eski hedefi kullanır).
  const effectiveFrom = todayKey();
  await prisma.readingTargetChange.upsert({
    where: { effectiveFrom },
    update: { target: dailyReadingPageTarget },
    create: { effectiveFrom, target: dailyReadingPageTarget },
  });

  revalidatePath("/parametreler");
  revalidatePath("/");
  revalidatePath("/kitap-okuma");
}
