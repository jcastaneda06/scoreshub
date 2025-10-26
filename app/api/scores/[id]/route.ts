import { supabase } from "@/config/supabase";
import { NextRequest } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id) throw console.error("No parameter id provided");
  console.log(`your id: ${id}`);
  return Response.json(await supabase.storage.from("scores").list(id));
}
