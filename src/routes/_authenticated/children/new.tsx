import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/children/new')({
  component: NewChildPage,
});

function NewChildPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add a Child</h1>
      <p className="text-gray-500">Child form coming in Phase 2...</p>
    </div>
  );
}
