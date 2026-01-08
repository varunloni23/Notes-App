'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NoteForm from '@/components/NoteForm';

interface Note {
  _id: string;
  title: string;
  content: string;
}

export default function EditNotePage() {
  const params = useParams();
  const noteId = params.id as string;
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await fetch(`/api/notes/${noteId}`);
        const data = await response.json();
        if (data.success) {
          setNote(data.data);
        } else {
          setError('Note not found');
        }
      } catch (err) {
        setError('Failed to fetch note');
      }
      setLoading(false);
    };

    fetchNote();
  }, [noteId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !note) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Note not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Edit Note</h1>
        <p className="text-gray-500 mt-1">Update your note details</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <NoteForm
          noteId={noteId}
          initialData={{
            title: note.title,
            content: note.content,
          }}
        />
      </div>
    </div>
  );
}
