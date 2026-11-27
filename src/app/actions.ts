"use server";

import { z } from "zod";
import { getSupabase } from "@/lib/supabase";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least a sentence.")
    .max(4000, "That's a bit long. Please keep it under 4,000 characters."),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string[]>>;
};

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get("website")) {
    return { status: "success", message: "Thanks, your message has been sent." };
  }

  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return { status: "error", message: "The contact form isn't connected yet. Please reach me on GitHub." };
  }

  const { error } = await supabase.from("contact_messages").insert(parsed.data);
  if (error) {
    console.error("contact insert failed", error.message);
    return { status: "error", message: "Something went wrong. Please try again in a minute." };
  }
  return { status: "success", message: "Thanks, your message has been sent. I'll reply soon." };
}
