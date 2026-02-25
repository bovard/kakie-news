import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/children/$childId')({
  component: EditChildPage,
});

function EditChildPage() {
  const { childId } = Route.useParams();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Child</h1>
      <p className="text-gray-500">Editing child {childId}... Coming in Phase 2.</p>
    </div>
  );
}
