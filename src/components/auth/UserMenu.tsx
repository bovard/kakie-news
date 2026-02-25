import { useAuth } from '../../context/AuthContext';

export function UserMenu() {
  const { user, signOut } = useAuth();

  if (!user) return null;

  return (
    <div className="flex items-center gap-3">
      {user.photoURL && (
        <img
          src={user.photoURL}
          alt={user.displayName ?? 'User'}
          className="w-8 h-8 rounded-full"
          referrerPolicy="no-referrer"
        />
      )}
      <span className="text-sm text-gray-700 hidden sm:inline">
        {user.displayName}
      </span>
      <button
        onClick={signOut}
        className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        Sign out
      </button>
    </div>
  );
}
