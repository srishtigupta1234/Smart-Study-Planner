import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4 text-center">
            <h1 className="text-9xl font-extrabold text-indigo-100">404</h1>
            <h2 className="mt-8 text-3xl font-bold text-slate-900">Page Not Found</h2>
            <p className="mt-4 text-slate-600 max-w-md">
                The page you are looking for does not exist or has been moved.
                Are you looking for your study plan?
            </p>
            <Link
                href="/"
                className="mt-8 px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 transition-all"
            >
                Go Home
            </Link>
        </div>
    );
}
