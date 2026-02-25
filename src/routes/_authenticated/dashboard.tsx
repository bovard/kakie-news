import { createFileRoute, Link } from '@tanstack/react-router';
import { useAuth } from '../../context/AuthContext';

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome, {user?.displayName?.split(' ')[0] ?? 'Parent'}!
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your children's daily newspapers
          </p>
        </div>
        <Link
          to="/children/new"
          className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          + Add Child
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
        <p className="text-gray-400 text-lg">
          No children added yet. Click "Add Child" to get started!
        </p>
      </div>
    </div>
  );
}
