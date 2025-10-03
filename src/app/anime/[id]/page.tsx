import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, Clock, Video, Plus } from 'lucide-react';
import { animeData } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import ReviewForm from '@/components/ReviewForm';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function AnimeDetailPage({ params }: { params: { id: string } }) {
  const anime = animeData.find((a) => a.id === parseInt(params.id, 10));

  if (!anime) {
    notFound();
  }

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-5 h-5 ${
            i <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <div className="relative aspect-[2/3] w-full">
              <Image
                src={anime.imageUrl}
                alt={`Poster for ${anime.title}`}
                fill
                className="object-cover"
                data-ai-hint={anime.imageHint}
              />
            </div>
          </Card>
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button className="w-full mt-4">
                  <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuItem>Watching</DropdownMenuItem>
                <DropdownMenuItem>Completed</DropdownMenuItem>
                <DropdownMenuItem>Planned to Watch</DropdownMenuItem>
                <DropdownMenuItem>On Hold</DropdownMenuItem>
                <DropdownMenuItem>Dropped</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="md:col-span-2 lg:col-span-3">
          <h1 className="text-4xl font-headline font-bold text-foreground">{anime.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-muted-foreground">
            {anime.avgRating > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400" />
                <span>{anime.avgRating.toFixed(1)}/5.0</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Clock className="w-5 h-5" />
              <span>{anime.releaseYear}</span>
            </div>
            <div className="flex items-center gap-1">
              <Video className="w-5 h-5" />
              <span>{anime.studio}</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {anime.genres.map((genre) => (
              <Badge key={genre} variant="secondary">{genre}</Badge>
            ))}
          </div>

          <p className="mt-6 text-foreground/80 leading-relaxed">{anime.synopsis}</p>

          <Separator className="my-8" />

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {anime.reviews.length > 0 ? (
                  anime.reviews.map((review, index) => (
                    <div key={review.id}>
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="w-full">
                          <div className="flex justify-between items-center">
                            <p className="font-semibold">{review.author}</p>
                            <div className="flex">{renderStars(review.rating)}</div>
                          </div>
                          <p className="text-sm text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                          <p className="mt-2 text-sm text-foreground/90">{review.comment}</p>
                        </div>
                      </div>
                      {index < anime.reviews.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">No reviews yet. Be the first to write one!</p>
                )}
              </CardContent>
            </Card>

            <ReviewForm animeId={anime.id} />

          </div>
        </div>
      </div>
    </div>
  );
}
