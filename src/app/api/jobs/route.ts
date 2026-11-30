import { NextResponse, type NextRequest } from "next/server";
import { allJobs } from "@/lib/jobs";

/** Jobs by id, for the favourites page (favourites live in the visitor's browser). */
export async function GET(req: NextRequest) {
  const ids = (req.nextUrl.searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, 100);
  const jobs = (await allJobs()).filter((j) => ids.includes(j.id));
  return NextResponse.json({ jobs });
}
