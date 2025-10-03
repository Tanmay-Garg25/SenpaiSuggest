import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { List, Users, Star } from 'lucide-react';
import { animeData } from '@/lib/placeholder-data';

export default function AdminDashboardPage() {
    const totalAnime = animeData.length;
    const totalReviews = animeData.reduce((acc, anime) => acc + anime.reviews.length, 0);
    const totalUsers = 1234; // mock data

  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-6">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Anime</CardTitle>
            <List className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAnime}</div>
            <p className="text-xs text-muted-foreground">
              Shows in the catalog
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalUsers}</div>
             <p className="text-xs text-muted-foreground">
              Registered users
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalReviews}</div>
             <p className="text-xs text-muted-foreground">
              Reviews written by users
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <Card>
            <CardHeader>
                <CardTitle>Welcome, Admin!</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Use the sidebar to navigate through the admin panel. You can manage anime, view analytics, and more.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
