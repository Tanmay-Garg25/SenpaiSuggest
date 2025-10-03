'use server';
/**
 * @fileOverview Recommends anime based on a user-provided description.
 *
 * - recommendAnimeBasedOnDescription - A function that takes a description and returns anime recommendations.
 * - RecommendAnimeBasedOnDescriptionInput - The input type for the recommendAnimeBasedOnDescription function.
 * - RecommendAnimeBasedOnDescriptionOutput - The return type for the recommendAnimeBasedOnDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendAnimeBasedOnDescriptionInputSchema = z.object({
  description: z.string().describe('A description of what the user is looking for in an anime.'),
});
export type RecommendAnimeBasedOnDescriptionInput = z.infer<typeof RecommendAnimeBasedOnDescriptionInputSchema>;

const RecommendAnimeBasedOnDescriptionOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended anime.'),
      description: z.string().describe('A short description of the anime.'),
    })
  ).describe('A list of anime recommendations based on the description.'),
});
export type RecommendAnimeBasedOnDescriptionOutput = z.infer<typeof RecommendAnimeBasedOnDescriptionOutputSchema>;

export async function recommendAnimeBasedOnDescription(input: RecommendAnimeBasedOnDescriptionInput): Promise<RecommendAnimeBasedOnDescriptionOutput> {
  return recommendAnimeBasedOnDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendAnimeBasedOnDescriptionPrompt',
  input: {schema: RecommendAnimeBasedOnDescriptionInputSchema},
  output: {schema: RecommendAnimeBasedOnDescriptionOutputSchema},
  prompt: `You are an anime recommendation expert. A user will provide a description of what they are looking for in an anime, and you will provide a list of recommendations that match their criteria.

User Description: {{{description}}}

Consider the user's description and generate a list of anime recommendations tailored to their interests. Provide the title and a short description for each recommendation.

Ensure that the recommendations are diverse and cater to different aspects of the user's preferences as described in the user description.

Format your response as a JSON object that adheres to the following schema:\n${JSON.stringify(RecommendAnimeBasedOnDescriptionOutputSchema.shape, null, 2)}`,
});

const recommendAnimeBasedOnDescriptionFlow = ai.defineFlow(
  {
    name: 'recommendAnimeBasedOnDescriptionFlow',
    inputSchema: RecommendAnimeBasedOnDescriptionInputSchema,
    outputSchema: RecommendAnimeBasedOnDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
