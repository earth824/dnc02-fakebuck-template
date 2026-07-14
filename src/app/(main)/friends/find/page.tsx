import FriendList from '@/components/features/friend/FriendList';

export default function FindFriendPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">People you may know</h2>
      <FriendList />
    </div>
  );
}
