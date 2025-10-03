'use server';

/**
 * @fileOverview Generates a concise anime synopsis using Genkit.
 *
 * - generateAnimeSynopsis - A function that generates an anime synopsis.
 * - GenerateAnimeSynopsisInput - The input type for the generateAnimeSynopsis function.
 * - GenerateAnimeSynopsisOutput - The return type for the generateAnimeSynopsis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAnimeSynopsisInputSchema = z.object({
  title: z.string().describe('The title of the anime.'),
  genre: z.string().describe('The genre of the anime.'),
  plot: z.string().describe('The plot of the anime.'),
});
export type GenerateAnimeSynopsisInput = z.infer<typeof GenerateAnimeSynopsisInputSchema>;

const GenerateAnimeSynopsisOutputSchema = z.object({
  synopsis: z.string().describe('A concise synopsis of the anime.'),
  progress: z.string().describe('A short summary of the flow.')
});
export type GenerateAnimeSynopsisOutput = z.infer<typeof GenerateAnimeSynopsisOutputSchema>;

export async function generateAnimeSynopsis(input: GenerateAnimeSynopsisInput): Promise<GenerateAnimeSynopsisOutput> {
  return generateAnimeSynopsisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAnimeSynopsisPrompt',
  input: {schema: GenerateAnimeSynopsisInputSchema},
  output: {schema: GenerateAnimeSynopsisOutputSchema},
  prompt: `You are an anime expert. Generate a concise synopsis for the anime based on the provided title, genre, and plot.

Title: {{{title}}}
Genre: {{{genre}}}
Plot: {{{plot}}}

Concise Synopsis:`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  }
});

const generateAnimeSynopsisFlow = ai.defineFlow(
  {
    name: 'generateAnimeSynopsisFlow',
    inputSchema: GenerateAnimeSynopsisInputSchema,
    outputSchema: GenerateAnimeSynopsisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      ...output!,
      progress: 'Generated a concise synopsis of the anime.',
    };
  }
);
