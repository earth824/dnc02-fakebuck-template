'use client';

import { Home, Users } from 'lucide-react';
import { usePathname } from 'next/navigation';
import NavigationItem from './NavigationItem';

const NAVIGATION_ITEMS = [
  { icon: Home, href: '/' },
  { icon: Users, href: '/friends' }
];

export default function MainNavigation() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center justify-center gap-2">
      {NAVIGATION_ITEMS.map(({ icon, href }) => {
        return (
          <NavigationItem
            key={href}
            icon={icon}
            href={href}
            isActive={
              href === '/' ? pathname === '/' : pathname.startsWith(href)
            }
          />
        );
      })}
    </nav>
  );
}
