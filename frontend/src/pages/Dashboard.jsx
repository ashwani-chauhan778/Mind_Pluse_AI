import {
    HeartPulse,
    ScanFace,
    MessageSquareText,
    Mic,
    BookOpen,
    Bot,
    Activity,
    CalendarDays,
    Sparkles,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import useAuth from "../hooks/useAuth";

import StatCard from "../components/StatCard";
import QuickActionCard from "../components/QuickActionCard";
import MoodChart from "../components/MoodChart";
import EmptyState from "../components/EmptyState";

const Dashboard = () => {

    const { user } = useAuth();

    const firstName = user?.name?.split(" ")[0] || "User";

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
                ? "Good Afternoon"
                : "Good Evening";

    const quickActions = [
        {
            title: "Face Analysis",
            description: "Explore visible facial expression patterns using AI.",
            icon: ScanFace,
            path: "/dashboard/face",
            color: "text-cyan-400",
        },
        {
            title: "Text Analysis",
            description: "Explore emotional signals expressed in your writing.",
            icon: MessageSquareText,
            path: "/dashboard/text",
            color: "text-purple-400",
        },
        {
            title: "Voice Analysis",
            description: "Explore emotional cues in speech and vocal patterns.",
            icon: Mic,
            path: "/dashboard/voice",
            color: "text-orange-400",
        },
        {
            title: "Mood Tracker",
            description: "Record how you feel and track your daily mood.",
            icon: HeartPulse,
            path: "/dashboard/mood",
            color: "text-emerald-400",
        },
        {
            title: "Personal Journal",
            description: "Create a personal space for thoughts and reflections.",
            icon: BookOpen,
            path: "/dashboard/journal",
            color: "text-blue-400",
        },
        {
            title: "AI Wellness Assistant",
            description: "Explore supportive wellness guidance and reflection.",
            icon: Bot,
            path: "/dashboard/chatbot",
            color: "text-pink-400",
        },
    ];

    return (
        <div className="max-w-400 mx-auto space-y-8">

            {/* Welcome Banner */}

            <section className="relative overflow-hidden
                rounded-3xl border border-cyan-500/20
                bg-gradient-to-br from-slate-900
                via-indigo-950 to-slate-900 p-7 lg:p-10">

                <div className="absolute right-0 top-0
                    w-72 h-72 bg-cyan-500/10
                    blur-3xl rounded-full" />

                <div className="relative">

                    <div className="inline-flex items-center
                        gap-2 text-cyan-400 text-sm mb-4">

                        <Sparkles size={18} />

                        Your Personal Wellness Workspace

                    </div>

                    <h1 className="text-3xl lg:text-4xl
                        font-bold mb-4">

                        {greeting}, {firstName}!

                    </h1>

                    <p className="text-slate-400 max-w-xl
                        leading-relaxed">

                        Take a moment to check in with yourself.
                        Understand your emotional patterns and
                        build healthier wellness habits, one day at a time.

                    </p>

                    <Link
                        to="/dashboard/mood"
                        className="inline-flex items-center gap-3
                            mt-6 px-6 py-3 rounded-xl
                            bg-cyan-500 hover:bg-cyan-400
                            text-slate-950 font-semibold transition"
                    >

                        <HeartPulse size={20} />

                        Record Today's Mood

                        <ArrowRight size={18} />

                    </Link>

                </div>

            </section>

            {/* Overview Cards */}

            <section className="grid grid-cols-1 sm:grid-cols-2
                xl:grid-cols-4 gap-5">

                <StatCard
                    title="Today's Mood"
                    value="—"
                    description="No mood recorded"
                    icon={HeartPulse}
                    color="cyan"
                />

                <StatCard
                    title="Emotion Sessions"
                    value="—"
                    description="Activity tracking coming soon"
                    icon={Activity}
                    color="purple"
                />

                <StatCard
                    title="Journal Entries"
                    value="—"
                    description="Journal tracking coming soon"
                    icon={BookOpen}
                    color="emerald"
                />

                <StatCard
                    title="Mood Check-ins"
                    value="—"
                    description="Mood tracking coming soon"
                    icon={CalendarDays}
                    color="orange"
                />

            </section>

            {/* Quick Actions */}

            <section>

                <div className="mb-5">

                    <h2 className="text-2xl font-semibold">
                        Explore MindPulse AI
                    </h2>

                    <p className="text-sm text-slate-500 mt-2">
                        Choose a feature to begin your wellness journey.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2
                    xl:grid-cols-3 gap-5">

                    {quickActions.map((action) => (

                        <QuickActionCard
                            key={action.path}
                            {...action}
                        />

                    ))}

                </div>

            </section>

            {/* Charts and Activity */}

            <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                <MoodChart data={[]} />

                <div className="bg-slate-900 border
                    border-slate-800 rounded-2xl p-6">

                    <h2 className="text-xl font-semibold">
                        Recent Activity
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Your latest wellness activities.
                    </p>

                    <EmptyState
                        icon={Activity}
                        title="No activity yet"
                        description="Your mood check-ins, journal entries and analysis sessions will appear here."
                    />

                </div>

            </section>

            {/* Wellness Notice */}

            <section className="flex items-start gap-4
                bg-cyan-500/5 border border-cyan-500/10
                rounded-2xl p-6">

                <ShieldCheck
                    size={28}
                    className="text-cyan-400 shrink-0"
                />

                <div>

                    <h3 className="font-semibold text-cyan-400">
                        Your Wellness Comes First
                    </h3>

                    <p className="text-sm text-slate-400
                        leading-relaxed mt-2">

                        MindPulse AI provides supportive wellness tools.
                        AI-generated emotion estimates may be inaccurate
                        and cannot determine your actual mental state.
                        This application does not provide medical diagnoses
                        or replace professional mental health care.

                    </p>

                </div>

            </section>

        </div>
    );
};

export default Dashboard;