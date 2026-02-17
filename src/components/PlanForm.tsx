'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { generateStudyPlan } from '@/actions/generatePlan'; // Make sure this path is correct
import { UserPreferences, StudyPlan } from '@/types';

export function PlanForm() {
    const router = useRouter();
    const [formData, setFormData] = useState<UserPreferences>({
        subjects: '',
        examDate: '',
        dailyHours: 2,
        weakSubjects: '',
        strongSubjects: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Basic validation
        if (!formData.subjects || !formData.examDate || formData.dailyHours < 1) {
            setError('Please fill in all required fields correctly.');
            setLoading(false);
            return;
        }

        try {
            const plan = await generateStudyPlan(formData);

            // Save to localStorage
            localStorage.setItem('studyPlan', JSON.stringify(plan));
            localStorage.setItem('userPreferences', JSON.stringify(formData));
            localStorage.removeItem('studyProgress');

            router.push('/dashboard');
        } catch (err) {
            setError('Failed to generate plan. Please try again later.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'dailyHours' ? Number(value) : value
        }));
    };

    return (
        <Card className="w-full max-w-2xl mx-auto p-6 md:p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Create Your Study Plan</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                    label="Subjects (comma separated)"
                    name="subjects"
                    placeholder="e.g. Math, Physics, History"
                    value={formData.subjects}
                    onChange={handleChange}
                    required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Exam Date"
                        name="examDate"
                        type="date"
                        value={formData.examDate}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        label="Daily Study Hours"
                        name="dailyHours"
                        type="number"
                        min="1"
                        max="16"
                        value={formData.dailyHours}
                        onChange={handleChange}
                        required
                    />
                </div>

                <Input
                    label="Weak Subjects (Need more focus)"
                    name="weakSubjects"
                    placeholder="e.g. History"
                    value={formData.weakSubjects}
                    onChange={handleChange}
                />

                <Input
                    label="Strong Subjects (Need less focus)"
                    name="strongSubjects"
                    placeholder="e.g. Math"
                    value={formData.strongSubjects}
                    onChange={handleChange}
                />

                {error && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    isLoading={loading}
                >
                    {loading ? 'Generating Plan...' : 'Generate My Study Plan'}
                </Button>
            </form>
        </Card>
    );
}
