import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { watchlist } from '@/lib/placeholder-data';
import { Eye, CheckCircle, ListTodo } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary">
              <AvatarImage src="https://i.pravatar.cc/150?u=mockuser" />
              <AvatarFallback>MU</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold font-headline">Mock User</h1>
              <p className="text-muted-foreground">user@example.com</p>
              <p className="text-sm mt-2">Joined on {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-8">
        <h2 className="text-2xl font-bold font-headline mb-4">Watchlist Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Watching</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{watchlist.watching.length}</div>
              <p className="text-xs text-muted-foreground">Currently watching shows</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{watchlist.completed.length}</div>
              <p className="text-xs text-muted-foreground">Finished shows</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Planned</CardTitle>
              <ListTodo className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{watchlist.planned.length}</div>
              <p className="text-xs text-muted-foreground">Shows to watch in the future</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
