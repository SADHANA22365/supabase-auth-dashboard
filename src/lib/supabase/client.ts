"use client";

import { createBrowserClient } from "@supabase/auth-helpers-nextjs";
import { env } from "@/env";

export const supabase = createBrowserClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
