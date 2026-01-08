import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getNote(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  try {
    const response = await fetch(`${baseUrl}/api/notes/${id}`, {
      cache: 'no-store',
    });
    const data = await response.json();
    if (!data.success) return null;
    return data.data;
  } catch (error) {
    return null;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function NotePage({ params }: PageProps) {
  const { id } = await params;
  const note = await getNote(id);

  if (!note) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          ← Back to Notes
        </Link>
      </div>

      <article className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <header className="mb-6 pb-6 border-b border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{note.title}</h1>
          <time className="text-sm text-gray-500">
            Created on {formatDate(note.createdAt)}
          </time>
        </header>

        <div className="prose prose-gray max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
        </div>

        <footer className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
          <Link
            href={`/notes/${note._id}/edit`}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Edit Note
          </Link>
          <Link
            href="/"
            className="border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-50 transition"
          >
            Back to List
          </Link>
        </footer>
      </article>
    </div>
  );
}
