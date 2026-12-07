"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE, AUTH_MAX_AGE, passwordMatches, sessionToken } from "@/lib/site-auth";
import { recordAttempt, resetAttempts, tooManyAttempts } from "@/lib/rate-limit";

export interface LoginState { error?: string }

const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60 * 1000;

/** Yalnızca site içi, tek eğik çizgiyle başlayan yollara yönlendir ("//x", "/\\x", "https://x" reddedilir). */
function safeNext(next: string): string {
  return /^\/(?![/\\])/.test(next) && next.length <= 500 ? next : "/";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "").slice(0, 200);
  const next = safeNext(String(formData.get("git") ?? "/"));

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "bilinmiyor").trim();
  const key = `login:${ip}`;
  if (tooManyAttempts(key, MAX_FAILS, WINDOW_MS)) {
    return { error: "Çok fazla hatalı deneme. Lütfen 15 dakika sonra tekrar dene." };
  }

  try {
    if (!(await passwordMatches(password))) {
      recordAttempt(key);
      await new Promise((r) => setTimeout(r, 800)); // kaba kuvvet denemelerini yavaşlat
      return { error: "Parola yanlış." };
    }
    resetAttempts(key);
    (await cookies()).set(AUTH_COOKIE, await sessionToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: AUTH_MAX_AGE,
      path: "/",
    });
  } catch (e) {
    console.error("[giris] oturum açılamadı", e instanceof Error ? e.message : e);
    return { error: "Giriş şu an yapılamıyor. Biraz sonra tekrar dene." };
  }
  redirect(next); // redirect, try/catch dışında olmalı (özel bir hata fırlatır)
}
