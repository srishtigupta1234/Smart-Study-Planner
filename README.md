# Smart Study Planner

A professional, AI-powered web application helping students generate personalized study schedules.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), React 19
- **Styling**: Tailwind CSS v4
- **AI**: Google Gemini API
- **Icons**: Lucide React
- **Persistence**: LocalStorage

## Features
- **AI-Generated Plans**: Custom timetables based on exam dates and weak subjects.
- **Interactive Dashboard**: Track daily progress and mark tasks as complete.
- **Responsive Design**: Professional UI optimized for mobile and desktop.
- **Data Persistence**: Plans are saved in your browser automatically.

## Setup Instructions

1.  **Clone the repository** (or navigate to the project directory):
    ```bash
    cd smart-study-planner
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env.local` file in the root directory and add your Gemini API Key:
    ```env
    GEMINI_API_KEY=your_gemini_api_key_here
    ```
    You can get a key from [Google AI Studio](https://aistudio.google.com/).

4.  **Run Locally**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000).

## Deployment (Vercel)

1.  Push your code to a Git repository (GitHub, GitLab, etc.).
2.  Go to [Vercel](https://vercel.com) and "Add New Project".
3.  Import your repository.
4.  In the "Environment Variables" section, add:
    - Key: `GEMINI_API_KEY`
    - Value: `your_actual_api_key`
5.  Click **Deploy**.

## Project Structure
- `src/app`: Application routes and layout
- `src/components`: UI components (Button, Card, Input) and Feature components (PlanForm, Dashboard)
- `src/actions`: Server Actions for AI integration
- `src/lib`: Utilities and helpers
- `src/types`: TypeScript definitions

## License
MIT
