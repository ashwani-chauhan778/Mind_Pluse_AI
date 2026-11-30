import { Link } from "react-router-dom";
import {
    BrainCircuit,
    ArrowLeft,
    ShieldCheck,
    HeartPulse,
    Sparkles,
} from "lucide-react";

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-white flex">

            {/* Left Branding Section */}

            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden
                bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950
                flex-col justify-between p-16">

                <div className="absolute top-20 left-20 w-80 h-80
                    bg-cyan-500/10 rounded-full blur-3xl" />

                <div className="absolute bottom-20 right-10 w-80 h-80
                    bg-purple-500/10 rounded-full blur-3xl" />

                <Link to="/" className="relative flex items-center gap-3">
                    <BrainCircuit size={42} className="text-cyan-400" />

                    <span className="text-3xl font-bold">
                        MindPulse
                        <span className="text-cyan-400"> AI</span>
                    </span>
                </Link>

                <div className="relative">

                    <div className="inline-flex items-center gap-2
                        bg-cyan-500/10 border border-cyan-500/20
                        rounded-full px-4 py-2 text-cyan-400 mb-8">

                        <Sparkles size={16} />
                        AI-Powered Mental Wellness

                    </div>

                    <h1 className="text-5xl xl:text-6xl font-bold leading-tight">
                        Understand Your
                        <span className="block text-cyan-400">
                            Emotions Better.
                        </span>
                    </h1>

                    <p className="text-slate-400 text-lg leading-relaxed mt-6">
                        Explore your emotional patterns, track your mood,
                        and build healthier wellness habits with MindPulse AI.
                    </p>

                    <div className="space-y-5 mt-10">

                        <div className="flex items-center gap-4">
                            <ShieldCheck className="text-cyan-400" />

                            <span className="text-slate-300">
                                Privacy-focused experience
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            <HeartPulse className="text-purple-400" />

                            <span className="text-slate-300">
                                Personalized wellness tracking
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            <BrainCircuit className="text-cyan-400" />

                            <span className="text-slate-300">
                                AI-assisted emotional insights
                            </span>
                        </div>

                    </div>

                </div>

                <p className="relative text-sm text-slate-500">
                    © {new Date().getFullYear()} MindPulse AI.
                    Built for better mental wellness.
                </p>

            </div>

            {/* Right Form Section */}

            <div className="w-full lg:w-1/2 flex flex-col
                justify-center items-center px-6 py-12">

                <div className="w-full max-w-md">

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2
                            text-slate-400 hover:text-cyan-400
                            transition mb-8"
                    >
                        <ArrowLeft size={18} />
                        Back to Home
                    </Link>

                    <div className="flex items-center gap-3 mb-8 lg:hidden">

                        <BrainCircuit size={36} className="text-cyan-400" />

                        <span className="text-2xl font-bold">
                            MindPulse AI
                        </span>

                    </div>

                    <h2 className="text-4xl font-bold mb-3">
                        {title}
                    </h2>

                    <p className="text-slate-400 mb-8">
                        {subtitle}
                    </p>

                    {children}

                    <p className="text-xs text-slate-500 text-center mt-8">
                        MindPulse AI supports mental wellness and is not
                        a substitute for professional medical care.
                    </p>

                </div>

            </div>

        </div>
    );
};

export default AuthLayout;