import NoteForm from '@/components/NoteForm';

export default function NewNotePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Create New Note</h1>
        <p className="text-gray-500 mt-1">Add a new note to your collection</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <NoteForm />
      </div>
    </div>
  );
}
