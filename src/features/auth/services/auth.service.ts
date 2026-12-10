import { createClient } from "@/src/lib/supabase/client";
import type { LoginInput, SignupInput } from "../schemas/auth.schema";

export async function signIn(input: LoginInput) {
  const supabase = createClient();
  return supabase.auth.signInWithPassword(input);
}

export async function signUp(input: SignupInput) {
  const supabase = createClient();
  const { name, email, password } = input;

  return supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  });
}

export async function signOut() {
  const supabase = createClient();
  return supabase.auth.signOut();
}
