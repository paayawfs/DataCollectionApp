import { list } from '@vercel/blob';
import Link from 'next/link';
import { Download } from 'lucide-react';

export const revalidate = 0; // Dynamic, no cache

export default async function Dashboard() {
    const { blobs } = await list();

    return (
        <main className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Image Dashboard</h1>
                        <p className="text-slate-500 mt-1">{blobs.length} images collected</p>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                        >
                            Back to Upload
                        </Link>
                        <a
                            href="/api/download"
                            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-sky-600 border border-transparent rounded-md shadow-sm hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Download All (.zip)
                        </a>
                    </div>
                </div>

                {blobs.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {blobs.map((blob) => (
                            <div key={blob.url} className="group relative aspect-square bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                                <img
                                    src={blob.url}
                                    alt={blob.pathname}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                                    <p className="text-white text-xs truncate w-full font-mono">{blob.pathname}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                        <p className="text-slate-500">No images uploaded yet.</p>
                    </div>
                )}
            </div>
        </main>
    );
}
