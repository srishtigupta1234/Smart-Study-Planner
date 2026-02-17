import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="py-6 px-4 md:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">Smart Study Planner</h1>
          <nav>
            <Link href="/setup" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-full mb-4">
            AI-Powered Personal Learning
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            Master Your Studies with <span className="text-indigo-600">Intelligent Planning</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Stop stressing about what to study. Let our AI create a personalized, optimized schedule tailored to your exam dates and weak areas.
          </p>
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/setup">
              <Button size="lg" className="w-full sm:w-auto px-8 py-6 text-lg shadow-lg shadow-indigo-200">
                Create My Study Plan
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 py-6 text-lg">
                Learn How It Works
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-8 bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Smart Study Planner. Built for students.
        </div>
      </footer>
    </div>
  );
}
