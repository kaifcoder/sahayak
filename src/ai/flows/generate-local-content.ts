'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating hyper-local educational content in a specified language.
 *
 * The flow takes a text prompt and a language as input and returns the generated content.
 * - generateLocalContent - A function that generates hyper-local content based on the prompt and language.
 * - GenerateLocalContentInput - The input type for the generateLocalContent function.
 * - GenerateLocalContentOutput - The return type for the generateLocalContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLocalContentInputSchema = z.object({
  prompt: z.string().describe('The text prompt for generating content.'),
  language: z.string().describe('The target language for the generated content.'),
});

export type GenerateLocalContentInput = z.infer<typeof GenerateLocalContentInputSchema>;

const GenerateLocalContentOutputSchema = z.object({
  content: z.string().describe('The generated hyper-local content.'),
});

export type GenerateLocalContentOutput = z.infer<typeof GenerateLocalContentOutputSchema>;

export async function generateLocalContent(input: GenerateLocalContentInput): Promise<GenerateLocalContentOutput> {
  return generateLocalContentFlow(input);
}

const generateLocalContentPrompt = ai.definePrompt({
  name: 'generateLocalContentPrompt',
  input: {schema: GenerateLocalContentInputSchema},
  output: {schema: GenerateLocalContentOutputSchema},
  prompt: `You are an expert educator specializing in generating hyper-local educational content.

  Please generate content in the specified language based on the given prompt. The content should be simple, culturally relevant, and engaging for students.

  Language: {{{language}}}
  Prompt: {{{prompt}}}
  `,
});

const generateLocalContentFlow = ai.defineFlow(
  {
    name: 'generateLocalContentFlow',
    inputSchema: GenerateLocalContentInputSchema,
    outputSchema: GenerateLocalContentOutputSchema,
  },
  async input => {
    const {output} = await generateLocalContentPrompt(input);
    return output!;
  }
);
