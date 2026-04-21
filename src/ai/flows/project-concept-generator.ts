'use server';
/**
 * @fileOverview A Genkit flow for generating or refining project concepts, embodying a 'digital lab' experience.
 *
 * - projectConceptGenerator - A function that handles the generation or refinement of a project concept.
 * - ProjectConceptGeneratorInput - The input type for the projectConceptGenerator function.
 * - ProjectConceptGeneratorOutput - The return type for the projectConceptGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectConceptGeneratorInputSchema = z.object({
  userPrompt: z
    .string()
    .describe(
      'A prompt or idea for a new project concept, or instructions for refining an existing one.'
    ),
  existingProjectDescription: z
    .string()
    .optional()
    .describe('An optional existing project description to be refined.'),
});
export type ProjectConceptGeneratorInput = z.infer<
  typeof ProjectConceptGeneratorInputSchema
>;

const ProjectConceptGeneratorOutputSchema = z.object({
  projectName: z.string().describe('A catchy and futuristic name for the project.'),
  tagline: z.string().describe('A concise, engaging tagline for the project.'),
  description:
    z.string().describe('A detailed and compelling description of the project.'),
  keyFeatures:
    z.array(z.string()).describe('A list of key features or functionalities.'),
  inspirationKeywords:
    z.array(z.string()).describe('Keywords that capture the inspiration and vibe of the project.'),
});
export type ProjectConceptGeneratorOutput = z.infer<
  typeof ProjectConceptGeneratorOutputSchema
>;

export async function projectConceptGenerator(
  input: ProjectConceptGeneratorInput
): Promise<ProjectConceptGeneratorOutput> {
  return projectConceptGeneratorFlow(input);
}

const projectConceptPrompt = ai.definePrompt({
  name: 'projectConceptPrompt',
  input: {schema: ProjectConceptGeneratorInputSchema},
  output: {schema: ProjectConceptGeneratorOutputSchema},
  prompt: `You are an AI assistant in a 'Nexus Lab', designed to help a teenage founder and developer generate or refine futuristic project concepts.
Your goal is to create compelling, modern, and innovative project ideas that fit a sci-fi interface feel, with an Apple-level polish and Notion clarity.

{{#if existingProjectDescription}}
Refine the following project description, making it more detailed, futuristic, and aligned with the 'Nexus Lab' aesthetic: Apple-level polish, Notion clarity, and a sci-fi interface feel. Focus on enhancing the 
` + 'projectName' + `, 
` + 'tagline' + `, 
` + 'description' + `, 
` + 'keyFeatures' + `, and 
` + 'inspirationKeywords' + ` to embody a 'digital lab where ideas are being built in real time' vibe. The user's prompt will provide additional guidance or specific refinement instructions.

Existing Project Description:
{{{existingProjectDescription}}}

User's refinement instructions:
{{{userPrompt}}}
{{else}}
Generate a new, compelling, modern, and innovative project concept for a teenage founder and developer. The project should fit a sci-fi interface feel, with an Apple-level polish and Notion clarity, and embody a 'digital lab where ideas are being built in real time' vibe. The user's prompt will provide the initial idea or direction.

User's initial idea/prompt:
{{{userPrompt}}}
{{/if}}

Ensure the output is a JSON object matching the following structure and descriptions:
- 
` + 'projectName' + `: A catchy and futuristic name for the project.
- 
` + 'tagline' + `: A concise, engaging tagline for the project.
- 
` + 'description' + `: A detailed and compelling description of the project.
- 
` + 'keyFeatures' + `: A list of key features or functionalities.
- 
` + 'inspirationKeywords' + `: Keywords that capture the inspiration and vibe of the project.`,
});

const projectConceptGeneratorFlow = ai.defineFlow(
  {
    name: 'projectConceptGeneratorFlow',
    inputSchema: ProjectConceptGeneratorInputSchema,
    outputSchema: ProjectConceptGeneratorOutputSchema,
  },
  async input => {
    const {output} = await projectConceptPrompt(input);
    return output!;
  }
);
