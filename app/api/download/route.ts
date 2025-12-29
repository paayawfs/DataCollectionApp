import { list } from '@vercel/blob';
import JSZip from 'jszip';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const { blobs } = await list();
        const zip = new JSZip();

        await Promise.all(blobs.map(async (blob) => {
            const response = await fetch(blob.url);
            const arrayBuffer = await response.arrayBuffer();
            const filename = blob.pathname.split('/').pop() || 'image';
            zip.file(filename, arrayBuffer);
        }));

        const content = await zip.generateAsync({ type: 'blob' });
        const arrayBuffer = await content.arrayBuffer();

        return new NextResponse(arrayBuffer, {
            headers: {
                'Content-Type': 'application/zip',
                'Content-Disposition': 'attachment; filename=food-images.zip',
            },
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to generate zip' }, { status: 500 });
    }
}
