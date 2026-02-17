'use server';

import { GoogleGenerativeAI } from "@google/generative-ai";
import { StudyPlan, UserPreferences } from '@/types';

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;

console.log("Gemini Key Loaded:", apiKey?.slice(0, 6));

export async function generateStudyPlan(
  data: UserPreferences
): Promise<StudyPlan> {

  if (!apiKey) {
    throw new Error('Gemini API Key is missing. Please set it in .env.local');
  }

  const genAI = new GoogleGenerativeAI(apiKey);

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = `
Act as an expert academic planner.

Subjects: ${data.subjects}
Exam Date: ${data.examDate}
Daily Hours: ${data.dailyHours}
Weak: ${data.weakSubjects}
Strong: ${data.strongSubjects}

Return ONLY valid JSON:

{
  "weeklyOverview": "",
  "dailyTimetable": [],
  "subjectDistribution": {},
  "revisionStrategy": ""
}
`;

  try {
    const result = await model.generateContent(prompt);

    const text = result.response.text();

    console.log("RAW GEMINI OUTPUT:", text);

    const cleanText = text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    return JSON.parse(cleanText);

  } catch (error) {
    console.error("FULL GEMINI ERROR:", error);
    throw error;
  }
}
