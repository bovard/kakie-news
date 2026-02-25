import { Link } from '@tanstack/react-router';
import { UserMenu } from '../auth/UserMenu';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-2">
            <h1 className="text-xl font-serif font-bold text-gray-900 tracking-wide">
              KAKIE NEWS
            </h1>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors [&.active]:text-amber-700 [&.active]:font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/generate"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors [&.active]:text-amber-700 [&.active]:font-medium"
            >
              Generate
            </Link>
            <Link
              to="/history"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors [&.active]:text-amber-700 [&.active]:font-medium"
            >
              History
            </Link>
            <UserMenu />
          </nav>
        </div>
      </div>
    </header>
  );
}
