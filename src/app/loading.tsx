export default function Loading() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
            <div className="flex flex-col items-center space-y-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
                <p className="text-slate-500 text-sm font-medium animate-pulse">Loading Smart Planner...</p>
            </div>
        </div>
    );
}
