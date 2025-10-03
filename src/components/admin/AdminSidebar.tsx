'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BarChart3, List, Clapperboard, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';

const adminNavItems = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/manage-anime', label: 'Manage Anime', icon: List },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-card h-screen sticky top-0">
      <div className="flex items-center justify-center h-16 border-b">
         <Link href="/" className="flex items-center gap-2">
          <Clapperboard className="w-7 h-7 text-primary" />
          <span className="text-lg font-bold text-foreground font-headline tracking-tight">
            SenpaiSuggest
          </span>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {adminNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-primary/10',
              pathname === item.href && 'bg-primary/10 text-primary'
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <Separator />
       <div className="p-4">
        <p className="text-xs text-muted-foreground">Admin Panel</p>
       </div>
    </aside>
  );
}
