import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const code = searchParams.get("code");
  const type = searchParams.get("type");

  if (code) {
    const supabase = await createClient();

    const { error } =
      await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Password recovery
      if (type === "recovery") {
        redirect("/reset-password");
      }

      // Successful authentication
      // Temporary destination until dashboard is ready
      redirect("/");
    }
  }

  // Invalid or expired authentication link
  if (type === "recovery") {
    redirect("/forgot-password?error=expired");
  }

  redirect("/login?error=authentication_failed");
}