import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { animeData } from '@/lib/placeholder-data';
import Image from 'next/image';

export default function ManageAnimePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-6">Manage Anime</h1>
      <Card>
        <CardHeader>
          <CardTitle>Anime Catalog</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  Poster
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Studio</TableHead>
                <TableHead className="hidden md:table-cell">Year</TableHead>
                <TableHead className="hidden md:table-cell">Rating</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {animeData.map((anime) => (
                <TableRow key={anime.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={anime.title}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={anime.imageUrl}
                      width="64"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{anime.title}</TableCell>
                  <TableCell>{anime.studio}</TableCell>
                  <TableCell className="hidden md:table-cell">{anime.releaseYear}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {anime.avgRating > 0 ? (
                        <Badge variant="outline">{anime.avgRating.toFixed(1)}</Badge>
                    ) : (
                        <Badge variant="secondary">Unrated</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
