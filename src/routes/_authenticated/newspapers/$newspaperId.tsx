import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/newspapers/$newspaperId')({
  component: ViewNewspaperPage,
});

function ViewNewspaperPage() {
  const { newspaperId } = Route.useParams();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Newspaper</h1>
      <p className="text-gray-500">Viewing newspaper {newspaperId}... Coming in Phase 6.</p>
    </div>
  );
}
