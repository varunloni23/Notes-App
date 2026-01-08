'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this note?')) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/notes/${note._id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.success) {
        onDelete(note._id);
      }
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
    setDeleting(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
          {note.title}
        </h3>
        <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
          {formatDate(note.createdAt)}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm line-clamp-3 mb-4">
        {note.content}
      </p>
      
      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => router.push(`/notes/${note._id}`)}
          className="flex-1 text-sm font-medium text-blue-600 hover:text-blue-700 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          View
        </button>
        <button
          onClick={() => router.push(`/notes/${note._id}/edit`)}
          className="flex-1 text-sm font-medium text-green-600 hover:text-green-700 py-2 rounded-lg hover:bg-green-50 transition"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex-1 text-sm font-medium text-red-600 hover:text-red-700 py-2 rounded-lg hover:bg-red-50 transition disabled:opacity-50"
        >
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
