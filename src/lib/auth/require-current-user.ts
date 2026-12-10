import "server-only";

import type { User } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/src/types/database";

export class UnauthenticatedError extends Error {
  constructor(message = "You must be signed in to manage jobs.") {
    super(message);
    this.name = "UnauthenticatedError";
  }
}

export async function requireCurrentUser(
  supabase: SupabaseClient<Database>,
): Promise<User> {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();


if (error) {
  if (
    error.name === "AuthSessionMissingError" ||
    ("status" in error && error.status === 401)
  ) {
    throw new UnauthenticatedError();
  }

  throw error;
}

if (!user) {
  throw new UnauthenticatedError();
}


  return user;
}

