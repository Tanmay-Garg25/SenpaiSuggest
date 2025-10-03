'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getRecommendations, FormState } from './actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Wand2 } from 'lucide-react';
import RecommendationsList from './RecommendationsList';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
      {pending ? (
        'Summoning Recommendations...'
      ) : (
        <>
          <Wand2 className="mr-2 h-5 w-5" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export default function RecommendationForm() {
  const initialState: FormState = { message: '', recommendations: null, timestamp: 0 };
  const [state, formAction] = useFormState(getRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.recommendations === null && state.timestamp > 0) {
      toast({
        title: 'Oops!',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state.message, state.recommendations, state.timestamp, toast]);

  return (
    <div>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="description"
          placeholder="Describe what you're looking for... e.g., 'a sci-fi anime with cool robots and a bit of romance' or 'something similar to Attack on Titan but with magic'"
          rows={5}
          className="text-base"
        />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.recommendations && (
        <div className="mt-12">
            <h2 className="text-3xl font-headline font-bold text-foreground mb-6">Your Personal Recommendations</h2>
            <RecommendationsList recommendations={state.recommendations.recommendations} />
        </div>
      )}
    </div>
  );
}
