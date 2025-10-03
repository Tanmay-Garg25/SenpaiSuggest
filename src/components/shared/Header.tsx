import Link from 'next/link';
import { Clapperboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AuthButton from '@/components/auth/AuthButton';

const Header = () => {
  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Clapperboard className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold text-foreground font-headline tracking-tight">
            SenpaiSuggest
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/catalog">Catalog</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/watchlist">Watchlist</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/recommendations">AI Recommender</Link>
          </Button>
           <Button variant="ghost" asChild>
            <Link href="/admin">Admin</Link>
          </Button>
        </nav>
        <div className="flex items-center gap-4">
          <AuthButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
