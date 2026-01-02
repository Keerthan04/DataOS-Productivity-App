# DataOS: The Productivity Operating System for Data Professionals

![DataOS Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3)

**DataOS** is a comprehensive productivity suite designed specifically for data scientists, analysts, and engineers. It combines deep work tracking, knowledge management (Second Brain), and career groth tools into a single, unified interface.

## 🌟 Key Features

### 🧠 Second Brain (RAG-Enabled)
- **AI-Powered Search**: Ask questions about your notes and get answers based on your own knowledge base.
- **Smart Organization**: Categorize notes by "Snippet Library", "Domain Knowledge", or "Internal Tooling".
- **Global Context**: The AI understands the context of all your notes simultaneously.

### ⚡ Command Center
- **Quick Capture**: Rapidly jot down thoughts or tasks.
- **Energy News**: Stay updated with the latest headlines from the energy sector.
- **Weather Widget**: Real-time weather updates based on your location.
- **Deep Work Countdown**: track time until your next deep work session.

### 🎯 Deep Work Tracker
- **Daily Planner**: View tasks in a focused daily table.
- **Date Management**: Schedule tasks for the future with an intuitive calendar picker.
- **Status Tracking**: Move tasks from Todo -> Doing -> Done.
- **Focus Mode**: Minimize distractions and execute.

## 📱 Mobile Ready (PWA)
DataOS is a fully installable **Progressive Web App (PWA)**.
- **Installable**: Add to your mobile home screen for an app-like experience.
- **Responsive**: Refactored sidebar and layout optimized for all screen sizes.

## 🛠️ Tech Stack
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via Neon)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **UI**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **AI**: [Google Gemini](https://deepmind.google/technologies/gemini/) (Embeddings & Generation)

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/productivity-os.git
    cd productivity-os
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment**:
    Create a `.env.local` file with:
    ```env
    DATABASE_URL=...
    GEMINI_API_KEY=...
    NEWS_API_KEY=...
    WEATHER_API_KEY=...
    ```

4.  **Run Migrations**:
    ```bash
    npx drizzle-kit push
    ```

5.  **Start Dev Server**:
    ```bash
    npm run dev
    ```

## 📄 License
MIT License.
