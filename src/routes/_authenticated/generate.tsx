import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/generate')({
  component: GeneratePage,
});

function GeneratePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Generate Today's News</h1>
      <p className="text-gray-500">Newspaper generation coming in Phase 6...</p>
    </div>
  );
}
