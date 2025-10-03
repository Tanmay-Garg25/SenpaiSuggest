'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { type RecommendAnimeBasedOnDescriptionOutput } from '@/ai/flows/recommend-anime-based-on-description';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Recommendation = RecommendAnimeBasedOnDescriptionOutput['recommendations'][0];

export default function RecommendationsList({ recommendations }: { recommendations: Recommendation[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recommendations.map((rec, index) => (
        <Card key={index} className="flex flex-col">
          <CardHeader>
            <CardTitle>{rec.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">{rec.description}</p>
          </CardContent>
          <div className="p-6 pt-0">
             <Button variant="outline" className="w-full">
                Find on Catalog
             </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
