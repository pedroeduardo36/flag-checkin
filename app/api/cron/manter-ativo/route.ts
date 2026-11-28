import { NextResponse } from "next/server";
import { withErrors } from "@/lib/server/http";
import { db } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

/**
 * Daily Vercel Cron (vercel.json). The free Supabase plan pauses a project after a week without activity,
 * which takes check-in down until someone restores it from the dashboard. One small query a day prevents that.
 * Public on purpose: it reads one count and answers only "ok".
 */
export const GET = withErrors(async () => {
  const { error } = await db().from("encontros").select("service_date", { count: "exact", head: true });
  if (error) throw error;
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
});
