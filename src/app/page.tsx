import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { animeData } from '@/lib/placeholder-data';
import AnimeCard from '@/components/AnimeCard';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const trendingAnime = [...animeData].sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 6);
  const heroImage = {
      imageUrl: "https://images.unsplash.com/photo-1580920459139-68dcb30f70fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhbmltZSUyMGxhbmRzY2FwZXxlbnwwfHx8fDE3NTk0MDY3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "A vibrant hero image with an anime aesthetic.",
      imageHint: "anime landscape"
  };

  return (
    <div className="space-y-16 pb-16">
      <section className="relative w-full h-[50vh] md:h-[60vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/10 to-transparent" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-start z-10">
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground tracking-tighter">
              Your Next Favorite Anime Awaits
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-xl">
              Discover hidden gems and timeless classics. Let our AI guide you to shows you'll love.
            </p>
            <div className="mt-8 flex gap-4">
              <Button size="lg" asChild>
                <Link href="/catalog">
                  Explore Catalog
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/recommendations">Get AI Recommendation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-3xl font-headline font-bold text-foreground">
            Trending Now
            </h2>
            <Button variant="link" asChild className="text-primary">
                <Link href="/catalog">View All</Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {trendingAnime.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>
    </div>
  );
}

    