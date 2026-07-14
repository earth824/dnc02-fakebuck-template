import EmptyState from '@/components/features/friend/EmptyState';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OutgoingRequestPage() {
  return (
    <EmptyState
      message="You haven't sent any friend requests yet."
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
