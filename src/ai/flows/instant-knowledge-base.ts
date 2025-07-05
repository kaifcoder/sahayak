'use server';

/**
 * @fileOverview Provides instant explanations for student questions in the local language, with analogies.
 *
 * - getExplanation - A function that handles the explanation generation process.
 * - GetExplanationInput - The input type for the getExplanation function.
 * - GetExplanationOutput - The return type for the getExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetExplanationInputSchema = z.object({
  question: z.string().describe('The question to be explained.'),
  language: z.string().describe('The language to provide the explanation in.'),
});
export type GetExplanationInput = z.infer<typeof GetExplanationInputSchema>;

const GetExplanationOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the question, with analogies.'),
});
export type GetExplanationOutput = z.infer<typeof GetExplanationOutputSchema>;

export async function getExplanation(input: GetExplanationInput): Promise<GetExplanationOutput> {
  return getExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getExplanationPrompt',
  input: {schema: GetExplanationInputSchema},
  output: {schema: GetExplanationOutputSchema},
  prompt: `You are a helpful teaching assistant. A student has asked the following question in {{{language}}}:

  {{question}}

  Provide a simple, accurate explanation in {{{language}}}, complete with easy-to-understand analogies.
`,
});

const getExplanationFlow = ai.defineFlow(
  {
    name: 'getExplanationFlow',
    inputSchema: GetExplanationInputSchema,
    outputSchema: GetExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
