'use client';

import { useState, useRef, useCallback } from 'react';
import { upload } from '@vercel/blob/client';
import { UploadCloud, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function UploadZone() {
    const inputFileRef = useRef<HTMLInputElement>(null);
    const [isDragActive, setIsDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState<{ url: string; filename: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleUpload = async (file: File) => {
        setUploading(true);
        setError(null);
        setResult(null);

        try {
            const newBlob = await upload(file.name, file, {
                access: 'public',
                handleUploadUrl: '/api/upload',
            });

            setResult({ url: newBlob.url, filename: file.name });
        } catch (err) {
            setError('Upload failed. Please try again.');
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    const onDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragActive(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragActive(false);
    }, []);

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleUpload(e.dataTransfer.files[0]);
        }
    }, []);

    return (
        <div className="w-full max-w-md mx-auto">
            <div
                className={cn(
                    "relative border-2 border-dashed rounded-xl p-10 transition-colors text-center cursor-pointer",
                    isDragActive ? "border-sky-500 bg-sky-50" : "border-slate-300 hover:border-slate-400",
                    uploading && "opacity-50 cursor-not-allowed"
                )}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={!uploading ? onDrop : undefined}
                onClick={() => !uploading && inputFileRef.current?.click()}
            >
                <input
                    ref={inputFileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                            handleUpload(e.target.files[0]);
                        }
                    }}
                    disabled={uploading}
                />

                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-slate-100 rounded-full">
                        {uploading ? (
                            <Loader2 className="w-8 h-8 text-sky-500 animate-spin" />
                        ) : (
                            <UploadCloud className="w-8 h-8 text-slate-500" />
                        )}
                    </div>
                    <div>
                        <p className="font-semibold text-lg text-slate-700">
                            {uploading ? 'Uploading...' : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                            SVG, PNG, JPG or GIF (max. 4MB)
                        </p>
                    </div>
                </div>
            </div>

            {result && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                        <p className="font-medium text-green-900">Upload Successful!</p>
                        <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-sm text-green-700 underline break-all">
                            {result.filename}
                        </a>
                        <p className="text-xs text-green-600 mt-1">Your image has been added to the collection.</p>
                    </div>
                </div>
            )}

            {error && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <p className="font-medium text-red-900">{error}</p>
                </div>
            )}
        </div>
    );
}
