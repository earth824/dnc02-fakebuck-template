import Image from 'next/image';
import CoverUploadDialog from './CoverUploadDialog';

export default function ProfileCover() {
  return (
    <div className="relative aspect-1095/405 bg-muted overflow-hidden rounded-b-lg max-w-273.75 mx-auto">
      <Image src="/cover.svg" alt="Cover photo" fill className="object-cover" />
      <CoverUploadDialog />
    </div>
  );
}
