import { Users } from 'lucide-react';

type EmptyStateProps = {
  message: string;
  action?: React.ReactNode;
};

export default function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 justify-center h-full">
      <Users className="size-24 text-muted-foreground opacity-40" />
      <p className="text-muted-foreground font-medium">{message}</p>
      {action}
    </div>
  );
}

// You don't have any friends yet. Find people you may know.
// No pending friend requests.
// You haven't sent any friend requests yet.
