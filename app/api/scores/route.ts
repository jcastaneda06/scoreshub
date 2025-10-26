import { supabase } from "@/config/supabase";

export async function GET() {
  const scores = await supabase.storage.from("scores").list();
  return Response.json(scores);
}
