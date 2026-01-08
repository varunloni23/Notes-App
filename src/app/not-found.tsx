import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-12">
      <div className="text-gray-400 text-6xl mb-4">🔍</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Note Not Found</h2>
      <p className="text-gray-500 mb-6">
        The note you&apos;re looking for doesn&apos;t exist or has been deleted.
      </p>
      <Link
        href="/"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition"
      >
        Back to Notes
      </Link>
    </div>
  );
}
