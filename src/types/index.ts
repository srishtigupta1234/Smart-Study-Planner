export interface StudySlot {
    time: string;
    activity: string;
    type: 'study' | 'break' | 'revision';
}

export interface DayPlan {
    day: string;
    date?: string; // Optional: specific date if applicable
    slots: StudySlot[];
    focus: string;
}

export interface StudyPlan {
    weeklyOverview: string;
    dailyTimetable: DayPlan[];
    subjectDistribution: Record<string, number>; // Subject name -> percentage/hours
    revisionStrategy: string;
}

export interface UserPreferences {
    subjects: string; // Comma separated from input
    examDate: string; // ISO Date string
    dailyHours: number;
    weakSubjects: string;
    strongSubjects: string;
}
