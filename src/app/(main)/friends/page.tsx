import EmptyState from '@/components/features/friend/EmptyState';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function FriendsPage() {
  return (
    <EmptyState
      message="You don't have any friends yet. Find people you may know."
      action={
        <Button
          size="lg"
          className="px-4"
          variant="outline"
          nativeButton={false}
          render={<Link href="/friends/find">Find Friends</Link>}
        />
      }
    />
  );
}
