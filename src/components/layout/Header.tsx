import Image from 'next/image';
import Link from 'next/link';
import MainNavigation from './MainNavigation';
import UserDropdown from './UserDropdown';

export default function Header() {
  return (
    <header className="sticky inset-0 h-14 bg-background shadow-sm px-4 flex justify-between items-center z-50">
      {/* Left: Logo */}
      <Link href="/" className="size-10 relative">
        <Image alt="Fakebuck" src="/logo.png" fill sizes="auto" />
      </Link>

      {/* Center: Nav icons */}
      <MainNavigation />

      {/* Right: Actions + User menu */}
      <UserDropdown />
    </header>
  );
}
