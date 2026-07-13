import FriendNavigation from '@/components/features/friend/FriendNavigation';

export default function FriendsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[16rem_1fr]">
      <aside className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto bg-background p-3 shadow">
        {/* Sidabar header  */}
        <h1 className="px-2 font-bold text-2xl py-3">Friends</h1>
        {/* Navigation */}
        <FriendNavigation />
      </aside>
      <main className="p-8">{children}</main>
    </div>
  );
}
