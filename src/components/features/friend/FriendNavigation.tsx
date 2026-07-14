'use client';

import { UserCheck, UserPlus, Users, UserX } from 'lucide-react';
import FriendNavigationItem from './FriendNavigationItem';
import { usePathname } from 'next/navigation';

const FRIEND_NAVIGATION_ITEMS = [
  {
    icon: Users,
    label: 'All Friends',
    href: '/friends'
  },
  {
    icon: UserCheck,
    label: 'Friend Request',
    href: '/friends/requests/incoming'
  },
  {
    icon: UserX,
    label: 'Sent Requests',
    href: '/friends/requests/outgoing'
  },
  {
    icon: UserPlus,
    label: 'Find People',
    href: '/friends/find'
  }
];

export default function FriendNavigation() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {FRIEND_NAVIGATION_ITEMS.map((item) => (
        <FriendNavigationItem
          key={item.href}
          href={item.href}
          icon={item.icon}
          label={item.label}
          active={pathname === item.href}
        />
      ))}
    </nav>
  );
}
