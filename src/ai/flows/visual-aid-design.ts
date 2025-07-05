'use server';

/**
 * @fileOverview Visual aid design flow for generating simple line drawings or charts from a text description.
 *
 * - generateVisualAid - A function that generates a visual aid based on a text description.
 * - GenerateVisualAidInput - The input type for the generateVisualAid function.
 * - GenerateVisualAidOutput - The return type for the generateVisualAid function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateVisualAidInputSchema = z.object({
  description: z
    .string()
    .describe("A description of the visual aid to generate (e.g., 'a line drawing of the water cycle')."),
});
export type GenerateVisualAidInput = z.infer<typeof GenerateVisualAidInputSchema>;

const GenerateVisualAidOutputSchema = z.object({
  visualAidDataUri: z
    .string()
    .describe('The visual aid as a data URI (e.g., a PNG image) with base64 encoding.'),
});
export type GenerateVisualAidOutput = z.infer<typeof GenerateVisualAidOutputSchema>;

export async function generateVisualAid(input: GenerateVisualAidInput): Promise<GenerateVisualAidOutput> {
  return generateVisualAidFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visualAidPrompt',
  input: {schema: GenerateVisualAidInputSchema},
  output: {schema: GenerateVisualAidOutputSchema},
  prompt: `Generate a simple visual aid based on the following description that can be easily replicated on a blackboard:

Description: {{{description}}}

Please provide the visual aid as a data URI with base64 encoding. The visual aid should be a PNG image. The image should be simple and suitable for a teacher to draw on a blackboard.`,
});

const generateVisualAidFlow = ai.defineFlow(
  {
    name: 'generateVisualAidFlow',
    inputSchema: GenerateVisualAidInputSchema,
    outputSchema: GenerateVisualAidOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: input.description,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    if (!media || !media.url) {
      throw new Error('Failed to generate visual aid.');
    }
    return {visualAidDataUri: media.url};
  }
);
