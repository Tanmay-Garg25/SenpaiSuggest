import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { watchlist } from '@/lib/placeholder-data';
import AnimeCard from '@/components/AnimeCard';

export default function WatchlistPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-headline font-bold text-foreground mb-8">My Watchlist</h1>
      <Tabs defaultValue="watching" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="watching">Watching ({watchlist.watching.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({watchlist.completed.length})</TabsTrigger>
          <TabsTrigger value="planned">Planned ({watchlist.planned.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="watching" className="mt-6">
          {watchlist.watching.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {watchlist.watching.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10">No anime in your 'Watching' list.</p>
          )}
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
          {watchlist.completed.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {watchlist.completed.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10">No anime in your 'Completed' list.</p>
          )}
        </TabsContent>
        <TabsContent value="planned" className="mt-6">
         {watchlist.planned.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {watchlist.planned.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-10">No anime in your 'Planned' list.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
