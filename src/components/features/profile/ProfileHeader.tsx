import { Button } from '@/components/ui/button';
import { Check, Trash2 } from 'lucide-react';
import ProfileCover from './ProfileCover';
import ProfileAvatar from './ProfileAvatar';
import FriendInfo from './FriendInfo';

export default function ProfileHeader() {
  return (
    <div className="bg-background shadow-sm">
      {/* Cover photo */}
      <ProfileCover />

      {/* Info bar */}
      <div className="max-w-260 mx-auto my-7 px-4">
        <div className="flex items-end justify-between pb-3">
          {/* Left: Avatar + Name */}
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <ProfileAvatar />

            {/* Name + friends */}
            <div>
              <h1 className="text-3xl font-bold">John Doe</h1>
              <FriendInfo />
            </div>
          </div>

          {/* Right: Action buttons */}
          <div className="flex items-center gap-2 pb-2">
            <Button className="font-semibold">
              <Check className="size-4" />
              Confirm
            </Button>
            <Button variant="outline" className="font-semibold">
              <Trash2 className="size-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
