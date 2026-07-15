'use client';

import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Camera } from 'lucide-react';
import { useState } from 'react';

export default function AvatarUploadDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="absolute bottom-3 right-2 size-9 rounded-full shadow"
          >
            <Camera className="size-4" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Edit profile picture</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center">
          <Avatar className="size-75 border">
            <AvatarImage src="/user.svg" alt="John Doe" />
          </Avatar>
        </div>
        <DialogFooter>
          {/* <Button className="w-full">Choose photo</Button> */}
          <div className="space-x-2">
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button>Save</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
