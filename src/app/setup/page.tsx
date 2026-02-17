import { PlanForm } from '@/components/PlanForm';

export default function SetupPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-3xl font-bold text-slate-900">Setup Your Planner</h1>
                    <p className="text-slate-600 mt-2">Tell us about your subjects and schedule.</p>
                </header>

                <PlanForm />
            </div>
        </div>
    );
}
