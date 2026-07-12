import Link from 'next/link';
import { Avatar, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import { LogOut } from 'lucide-react';

export default function UserDropdown() {
  return (
    <DropdownMenu>
      {/* Toggle User Menu */}
      <DropdownMenuTrigger
        render={
          <button>
            <Avatar className="size-10">
              <AvatarImage src="/profile.png" alt="User" />
            </Avatar>
          </button>
        }
      />

      {/* User Menu */}
      <DropdownMenuContent align="end" className="w-72 p-2">
        {/* Profile */}
        <DropdownMenuItem
          className="p-2 w-full rounded-lg cursor-pointer"
          render={
            <Link href="/profile">
              <Avatar className="size-9">
                <AvatarImage src="/profile.png" alt="User" />
              </Avatar>
              <div>
                <p className="font-semibold text-sm">Your Name</p>
                <p className="text-xs text-muted-foreground">
                  See your profile
                </p>
              </div>
            </Link>
          }
        />

        {/* Line seperator */}
        <DropdownMenuSeparator className="my-2 mx-0" />

        {/* Logo out */}
        <DropdownMenuItem
          className="p-2 w-full rounded-lg cursor-pointer"
          render={
            <div>
              <div className="size-9 bg-gray-300 rounded-full flex items-center justify-center">
                <LogOut />
              </div>
              <p className="font-medium text-sm">Log out</p>
            </div>
          }
        ></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
