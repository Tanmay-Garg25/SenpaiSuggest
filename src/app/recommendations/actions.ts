'use server';

import { recommendAnimeBasedOnDescription, type RecommendAnimeBasedOnDescriptionOutput } from '@/ai/flows/recommend-anime-based-on-description';
import { z } from 'zod';

const schema = z.object({
  description: z.string().min(10, { message: 'Please provide a more detailed description.' }),
});

export type FormState = {
  message: string;
  recommendations: RecommendAnimeBasedOnDescriptionOutput | null;
  timestamp: number;
}

export async function getRecommendations(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.description?.[0] || 'Invalid input.',
      recommendations: null,
      timestamp: Date.now(),
    };
  }

  try {
    const result = await recommendAnimeBasedOnDescription({ description: validatedFields.data.description });
    if (!result.recommendations || result.recommendations.length === 0) {
      return {
        message: "Couldn't find any recommendations for that. Try being more specific!",
        recommendations: null,
        timestamp: Date.now(),
      }
    }

    return {
      message: 'Here are your recommendations!',
      recommendations: result,
      timestamp: Date.now(),
    };

  } catch (e) {
    console.error(e);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      recommendations: null,
      timestamp: Date.now(),
    };
  }
}
