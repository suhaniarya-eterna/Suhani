"use server";

import {
  projectConceptGenerator,
  ProjectConceptGeneratorInput,
} from "@/ai/flows/project-concept-generator";
import { z } from "zod";

const ActionInputSchema = z.object({
  userPrompt: z.string().min(10, {
    message: "Prompt must be at least 10 characters long.",
  }),
  existingProjectDescription: z.string().optional(),
});

export async function generateProjectConceptAction(
  input: ProjectConceptGeneratorInput
) {
  const validatedFields = ActionInputSchema.safeParse(input);

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.userPrompt?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await projectConceptGenerator(validatedFields.data);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
