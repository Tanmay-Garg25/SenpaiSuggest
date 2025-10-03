import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Anime } from '@/lib/placeholder-data';

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard = ({ anime }: AnimeCardProps) => {
  return (
    <Link href={`/anime/${anime.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:border-primary">
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={anime.imageUrl}
            alt={`Poster for ${anime.title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={anime.imageHint}
          />
        </div>
        <CardContent className="p-4 flex flex-col flex-grow">
          <h3 className="font-headline text-lg font-semibold leading-tight truncate group-hover:text-primary transition-colors">
            {anime.title}
          </h3>
          <div className="flex items-center justify-between mt-2 text-sm text-muted-foreground flex-grow">
            <span>{anime.releaseYear}</span>
            {anime.avgRating > 0 && (
              <Badge variant="outline" className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span>{anime.avgRating.toFixed(1)}</span>
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default AnimeCard;
