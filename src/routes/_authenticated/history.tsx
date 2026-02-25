import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/history')({
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Newspaper History</h1>
      <p className="text-gray-500">History view coming in Phase 6...</p>
    </div>
  );
}
