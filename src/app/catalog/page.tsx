'use client';

import { useState, useMemo } from 'react';
import { animeData, allGenres, allStudios, allReleaseYears } from '@/lib/placeholder-data';
import AnimeCard from '@/components/AnimeCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

export default function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedStudio, setSelectedStudio] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const filteredAnime = useMemo(() => {
    return animeData.filter((anime) => {
      const matchesSearch = anime.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'all' || anime.genres.includes(selectedGenre);
      const matchesStudio = selectedStudio === 'all' || anime.studio === selectedStudio;
      const matchesYear = selectedYear === 'all' || anime.releaseYear === parseInt(selectedYear, 10);
      return matchesSearch && matchesGenre && matchesStudio && matchesYear;
    });
  }, [searchTerm, selectedGenre, selectedStudio, selectedYear]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-headline font-bold text-foreground mb-4">Anime Catalog</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select value={selectedGenre} onValueChange={setSelectedGenre}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by Genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              {allGenres.map((genre) => (
                <SelectItem key={genre} value={genre}>
                  {genre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStudio} onValueChange={setSelectedStudio}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by Studio" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Studios</SelectItem>
              {allStudios.map((studio) => (
                <SelectItem key={studio} value={studio}>
                  {studio}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {allReleaseYears.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredAnime.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {filteredAnime.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No anime found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
