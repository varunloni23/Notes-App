import Link from 'next/link';
import NotesList from '@/components/NotesList';

export default function Home() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Notes</h1>
          <p className="text-gray-500 mt-1">Manage your notes in one place</p>
        </div>
        <Link
          href="/notes/new"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition flex items-center gap-2"
        >
          <span>+</span>
          <span>New Note</span>
        </Link>
      </div>

      <NotesList />
    </div>
  );
}
