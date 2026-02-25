import { createFileRoute, redirect } from '@tanstack/react-router';
import { LoginButton } from '../components/auth/LoginButton';

export const Route = createFileRoute('/')({
  beforeLoad: ({ context }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({ to: '/dashboard' });
    }
  },
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="text-center space-y-8 px-4">
        <div className="space-y-2">
          <h1 className="text-6xl font-serif font-bold text-gray-900 tracking-wide">
            KAKIE NEWS
          </h1>
          <div className="h-1 w-48 bg-gray-900 mx-auto" />
          <p className="text-sm text-gray-500 tracking-widest uppercase">
            Est. 2026
          </p>
        </div>
        <p className="text-xl text-gray-600 max-w-md mx-auto">
          A personalized daily newspaper for your kids — weather, activities, and fun,
          tailored to every age.
        </p>
        <LoginButton />
      </div>
    </div>
  );
}
