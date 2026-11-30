"use client";
import { createBrowserClient } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseBrowserReady = Boolean(url && key);
export const supabaseBrowser = () => (supabaseBrowserReady ? createBrowserClient(url!, key!) : null);
