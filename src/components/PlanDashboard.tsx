'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StudyPlan, UserPreferences } from '@/types';
import { CheckCircle2, Circle, Clock, BookOpen, Calendar, BarChart3, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils'; // Keep this import for conditional classes

export function PlanDashboard() {
    const router = useRouter();
    const [plan, setPlan] = useState<StudyPlan | null>(null);
    const [preferences, setPreferences] = useState<UserPreferences | null>(null);
    const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load data from localStorage
        const savedPlan = localStorage.getItem('studyPlan');
        const savedPreferences = localStorage.getItem('userPreferences');
        const savedProgress = localStorage.getItem('studyProgress');

        if (!savedPlan || !savedPreferences) {
            router.push('/setup');
            return;
        }

        try {
            setPlan(JSON.parse(savedPlan));
            setPreferences(JSON.parse(savedPreferences));
            if (savedProgress) {
                setCompletedTasks(JSON.parse(savedProgress));
            }
        } catch (e) {
            console.error('Failed to parse plan', e);
            router.push('/setup');
        } finally {
            setLoading(false);
        }
    }, [router]);

    const toggleTask = (dayIndex: number, slotIndex: number) => {
        const taskId = `${dayIndex}-${slotIndex}`;
        const newCompleted = {
            ...completedTasks,
            [taskId]: !completedTasks[taskId]
        };
        setCompletedTasks(newCompleted);
        localStorage.setItem('studyProgress', JSON.stringify(newCompleted));
    };

    const clearData = () => {
        if (confirm('Are you sure you want to clear your plan? This cannot be undone.')) {
            localStorage.removeItem('studyPlan');
            localStorage.removeItem('userPreferences');
            localStorage.removeItem('studyProgress');
            router.push('/');
        }
    };

    if (loading || !plan) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Your Study Plan</h1>
                    <p className="text-slate-500 mt-1">
                        Exam Date: {new Date(preferences?.examDate || '').toLocaleDateString()}
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" onClick={() => router.push('/setup')}>
                        Edit Inputs
                    </Button>
                    <Button variant="ghost" onClick={clearData} className="text-red-500 hover:bg-red-50 hover:text-red-600">
                        Reset Plan
                    </Button>
                </div>
            </div>

            {/* Weekly Overview */}
            <Card title="Weekly Strategy" className="bg-indigo-50 border-indigo-100">
                <p className="text-indigo-900 leading-relaxed font-medium">
                    {plan.weeklyOverview}
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                    <div className="px-4 py-2 bg-white rounded-lg shadow-sm text-sm font-medium text-indigo-600">
                        🎯 Focus: {preferences?.weakSubjects}
                    </div>
                    <div className="px-4 py-2 bg-white rounded-lg shadow-sm text-sm font-medium text-emerald-600">
                        💪 Strength: {preferences?.strongSubjects}
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Schedule */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-600" /> Daily Schedule
                    </h2>

                    <div className="space-y-4">
                        {plan.dailyTimetable.map((day, dayIndex) => (
                            <Card
                                key={dayIndex}
                                className={cn(
                                    "border-l-4 transition-all hover:shadow-md",
                                    day.day === today ? "border-l-indigo-600 ring-1 ring-indigo-50" : "border-l-transparent"
                                )}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-slate-900">{day.day}</h3>
                                    <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded text-slate-600">
                                        Focus: {day.focus}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {day.slots.map((slot, slotIndex) => {
                                        const taskId = `${dayIndex}-${slotIndex}`;
                                        const isCompleted = completedTasks[taskId];
                                        const isBreak = slot.type === 'break';

                                        return (
                                            <div
                                                key={slotIndex}
                                                className={cn(
                                                    "flex items-start gap-3 p-3 rounded-lg transition-colors",
                                                    isBreak ? "bg-amber-50/50" : "bg-white hover:bg-slate-50",
                                                    isCompleted && "opacity-50"
                                                )}
                                            >
                                                {!isBreak && (
                                                    <button
                                                        onClick={() => toggleTask(dayIndex, slotIndex)}
                                                        className="mt-1 text-slate-400 hover:text-indigo-600 transition-colors"
                                                    >
                                                        {isCompleted ? (
                                                            <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                                                        ) : (
                                                            <Circle className="w-5 h-5" />
                                                        )}
                                                    </button>
                                                )}
                                                {isBreak && <Clock className="w-5 h-5 mt-1 text-amber-500" />}

                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <span className={cn(
                                                            "font-medium",
                                                            isCompleted && "line-through text-slate-400",
                                                            isBreak ? "text-amber-700" : "text-slate-900"
                                                        )}>
                                                            {slot.activity}
                                                        </span>
                                                        <span className="text-xs text-slate-500 whitespace-nowrap ml-2">
                                                            {slot.time}
                                                        </span>
                                                    </div>
                                                    {slot.type === 'revision' && (
                                                        <span className="text-xs text-indigo-600 font-medium mt-1 block">
                                                            Revision Session
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Subject Distribution */}
                    <Card title="Subject Distribution">
                        <div className="space-y-4">
                            {Object.entries(plan.subjectDistribution).map(([subject, value]) => (
                                <div key={subject}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-slate-700">{subject}</span>
                                        <span className="text-slate-500">{value}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-indigo-600 rounded-full"
                                            style={{ width: `${value}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Revision Strategy */}
                    <Card title="Revision Strategy" className="bg-indigo-600 text-white">
                        <div className="space-y-3">
                            <BookOpen className="w-8 h-8 opacity-80" />
                            <p className="text-indigo-50 text-sm leading-relaxed">
                                {plan.revisionStrategy}
                            </p>
                        </div>
                    </Card>

                    {/* Stats */}
                    <Card title="Progress">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900">
                                    {Object.keys(completedTasks).length}
                                </p>
                                <p className="text-xs text-slate-500">Tasks Completed</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
