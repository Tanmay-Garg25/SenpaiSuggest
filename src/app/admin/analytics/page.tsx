import { animeData, allGenres } from '@/lib/placeholder-data';
import AnalyticsChart from '@/components/admin/AnalyticsChart';

export default function AnalyticsPage() {
    const genreCounts: { [key: string]: number } = {};
    allGenres.forEach(genre => genreCounts[genre] = 0);

    animeData.forEach(anime => {
        anime.genres.forEach(genre => {
            if(genre in genreCounts) {
                genreCounts[genre]++;
            }
        })
    });

    const chartData = Object.entries(genreCounts).map(([name, total]) => ({name, total}));

  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-6">Analytics</h1>
      <div className="grid grid-cols-1 gap-6">
          <AnalyticsChart data={chartData} />
      </div>
    </div>
  );
}
