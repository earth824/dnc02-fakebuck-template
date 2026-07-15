'use client';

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
import { Camera, FileImage } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export default function CoverUploadDialog() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            className="absolute bottom-4 right-4 bg-background shadow font-semibold rounded-lg"
            variant="outline"
            data-slot="dialog-trigger"
          >
            <Camera className="size-4" />
            Edit cover photo
          </Button>
        }
      />
      <DialogContent className="sm:max-w-6xl">
        <DialogHeader>
          <DialogTitle>Edit cover photo</DialogTitle>
        </DialogHeader>
        <div className="relative aspect-1095/405 rounded-lg overflow-hidden bg-foreground/10 flex justify-center items-center">
          <FileImage className="size-20 text-muted-foreground" />
          <Image alt="cover" src="/cover.svg" fill className="object-cover" />
        </div>
        <DialogFooter>
          {/* <Button className="w-full">Choose cover photo</Button> */}
          <div className="space-x-2">
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button>Save</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
