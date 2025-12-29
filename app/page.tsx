import UploadZone from '@/components/upload-zone';

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-50 py-20 px-4">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                        Food Image Collector
                    </h1>
                    <p className="text-lg text-slate-600 max-w-xl mx-auto">
                        Help build our dataset! Upload your food photos below.
                        We appreciate your contribution.
                    </p>
                </div>

                <UploadZone />
            </div>
        </main>
    );
}
