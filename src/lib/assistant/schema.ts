import "server-only";

import { z } from "zod";

import { CHAT_LIMITS } from "@/types/assistant";

/** Strict validation of everything the browser sends. Unknown keys are rejected. */
export const chatRequestSchema = z.strictObject({
  messages: z
    .array(
      z.strictObject({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(CHAT_LIMITS.maxMessageLength),
      }),
    )
    .min(1)
    .max(CHAT_LIMITS.maxHistory)
    .refine((msgs) => msgs.at(-1)?.role === "user", { message: "Last message must be from the user." }),
});

export type ValidChatRequest = z.infer<typeof chatRequestSchema>;
