// src/ai/flows/create-differentiated-materials.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for creating differentiated worksheet versions from a textbook page photo.
 *
 * - createDifferentiatedMaterials - A function that handles the generation of differentiated worksheets.
 * - CreateDifferentiatedMaterialsInput - The input type for the createDifferentiatedMaterials function.
 * - CreateDifferentiatedMaterialsOutput - The return type for the createDifferentiatedMaterials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateDifferentiatedMaterialsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a textbook page, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  gradeLevels: z
    .string()
    .describe('Comma separated list of grade levels to create worksheets for (e.g., 1, 2, 3).'),
});
export type CreateDifferentiatedMaterialsInput = z.infer<typeof CreateDifferentiatedMaterialsInputSchema>;

const CreateDifferentiatedMaterialsOutputSchema = z.object({
  worksheets: z.array(
    z.object({
      gradeLevel: z.string().describe('The grade level of the worksheet.'),
      worksheetContent: z.string().describe('The content of the generated worksheet.'),
    })
  ).describe('Array of differentiated worksheets for each grade level.'),
});
export type CreateDifferentiatedMaterialsOutput = z.infer<typeof CreateDifferentiatedMaterialsOutputSchema>;

export async function createDifferentiatedMaterials(input: CreateDifferentiatedMaterialsInput): Promise<CreateDifferentiatedMaterialsOutput> {
  return createDifferentiatedMaterialsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createDifferentiatedMaterialsPrompt',
  input: {schema: CreateDifferentiatedMaterialsInputSchema},
  output: {schema: CreateDifferentiatedMaterialsOutputSchema},
  prompt: `You are an expert educator specializing in creating differentiated learning materials.

You will receive a photo of a textbook page and a list of grade levels.
Your task is to generate a worksheet tailored to each grade level, based on the content of the textbook page.

Textbook Page Photo: {{media url=photoDataUri}}
Grade Levels: {{{gradeLevels}}}

For each grade level, create a worksheet that is appropriate for their level of understanding.
The worksheets should be engaging and help students learn the material in the textbook page.

Output the worksheets as a JSON array of objects, where each object has a gradeLevel and worksheetContent field.
`,
});

const createDifferentiatedMaterialsFlow = ai.defineFlow(
  {
    name: 'createDifferentiatedMaterialsFlow',
    inputSchema: CreateDifferentiatedMaterialsInputSchema,
    outputSchema: CreateDifferentiatedMaterialsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
