import { z } from "zod";

export const CounselorSchema = z.object({
  summary: z.string(),
  school_list: z.object({
    reach: z.array(z.string()).default([]),
    match: z.array(z.string()).default([]),
    safety: z.array(z.string()).default([])
  }),
  next_steps: z.array(z.string()).default([])
});

export type CounselorOutput = z.infer<typeof CounselorSchema>;

/** Plain JSON Schema for OpenAI structured outputs */
export const counselorJsonSchema = {
  name: "counselor_output",
  schema: {
    type: "object",
    properties: {
      summary: { type: "string" },
      school_list: {
        type: "object",
        properties: {
          reach: { type: "array", items: { type: "string" } },
          match: { type: "array", items: { type: "string" } },
          safety: { type: "array", items: { type: "string" } }
        },
        required: ["reach", "match", "safety"]
      },
      next_steps: { type: "array", items: { type: "string" } }
    },
    required: ["summary", "school_list", "next_steps"]
  }
} as const;
