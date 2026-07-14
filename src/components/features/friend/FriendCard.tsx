import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function FriendCard() {
  return (
    <div className="bg-background rounded-lg shadow overflow-hidden w-full max-w-60 border">
      {/* Profile image */}
      <div className="relative aspect-square w-full">
        <Image
          src="/user.svg"
          alt="user"
          fill
          className="object-cover"
          sizes="auto"
        />
        {/* <div className="h-full bg-foreground opacity-10 flex items-center justify-center"></div> */}
      </div>

      {/* Info + actions */}
      <div className="p-3 grid gap-3">
        <p className="font-semibold text-sm leading-tight truncate">John Doe</p>
        <div className="grid gap-2">
          <Button className="rounded-lg">Confirm</Button>
          <Button variant="outline" className="rounded-lg ">
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
