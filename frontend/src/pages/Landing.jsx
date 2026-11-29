import {
  BrainCircuit,
  ScanFace,
  MessageSquare,
  Mic,
  HeartPulse,
  Bot,
  ChartNoAxesCombined,
  ArrowRight,
  Sparkles,
  ShieldCheck
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";

export default function Landing() {

  const features = [
    {
      icon: ScanFace,
      title: "Facial Expression Analysis",
      description:
        "Explore AI-estimated facial expression patterns using computer vision."
    },
    {
      icon: MessageSquare,
      title: "Text Emotion Analysis",
      description:
        "Analyze emotional language patterns using Natural Language Processing."
    },
    {
      icon: Mic,
      title: "Voice Emotion Analysis",
      description:
        "Explore estimated emotional cues in speech using audio processing."
    },
    {
      icon: HeartPulse,
      title: "Mood Tracking",
      description:
        "Record your daily mood and understand your self-reported emotional patterns."
    },
    {
      icon: Bot,
      title: "AI Wellness Assistant",
      description:
        "Interact with a supportive AI assistant for guided self-reflection."
    },
    {
      icon: ChartNoAxesCombined,
      title: "Wellness Analytics",
      description:
        "Visualize your mood history and personal wellness trends."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Share Your Mood",
      description:
        "Record how you feel or optionally provide text, facial expressions or voice inputs."
    },
    {
      number: "02",
      title: "AI Analysis",
      description:
        "AI models analyze the submitted inputs and generate estimated insights."
    },
    {
      number: "03",
      title: "Understand Your Patterns",
      description:
        "Explore your personal dashboard, mood history and wellness suggestions."
    }
  ];

  return (

    <div className="bg-slate-950 text-white min-h-screen">

      <Navbar />

      {/* Hero Section */}

      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden pt-24"
      >

        <div className="absolute top-20 left-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px]" />

        <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[130px]" />

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-16">

          <div>

            <div className="inline-flex items-center gap-2 border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 rounded-full text-cyan-400 text-sm mb-8">

              <Sparkles size={16} />

              AI-Powered Mental Wellness Platform

            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">

              Understand Your

              <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

                Emotions Better.

              </span>

            </h1>

            <p className="text-slate-400 text-lg leading-relaxed mt-6 max-w-xl">

              MindPulse AI combines Artificial Intelligence,
              mood tracking and personal wellness insights
              to help you better understand your emotional
              patterns.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/signup"
                className="flex items-center gap-3 bg-cyan-400 text-slate-950 font-semibold px-7 py-4 rounded-xl hover:bg-cyan-300 transition"
              >

                Get Started

                <ArrowRight size={20} />

              </Link>

              <a
                href="#features"
                className="border border-white/20 px-7 py-4 rounded-xl hover:bg-white/10 transition"
              >

                Explore Features

              </a>

            </div>

            <div className="flex items-center gap-2 text-slate-400 text-sm mt-8">

              <ShieldCheck
                size={20}
                className="text-cyan-400"
              />

              Designed for personal wellness and self-reflection

            </div>

          </div>

          {/* Hero Visual */}

          <div className="flex justify-center items-center py-12">

            <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">

              <div className="absolute inset-0 rounded-full border border-cyan-400/20 animate-pulse" />

              <div className="absolute inset-8 rounded-full border border-purple-400/30" />

              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/20 blur-xl" />

              <BrainCircuit
                size={160}
                strokeWidth={1}
                className="relative text-cyan-400 animate-pulse"
              />

            </div>

          </div>

        </div>

      </section>

      {/* Features Section */}

      <section
        id="features"
        className="py-24 bg-slate-900/50 scroll-mt-20"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-cyan-400 font-semibold mb-4">
              POWERFUL AI FEATURES
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">

              Your Personal Wellness Companion

            </h2>

            <p className="text-slate-400 mt-5 max-w-2xl mx-auto">

              Multiple AI-powered tools designed to support
              emotional awareness and personal reflection.

            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {features.map((feature) => (

              <FeatureCard
                key={feature.title}
                {...feature}
              />

            ))}

          </div>

        </div>

      </section>

      {/* How It Works */}

      <section
        id="how-it-works"
        className="py-24 scroll-mt-20"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="text-cyan-400 mb-4 font-semibold">
              SIMPLE PROCESS
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              How MindPulse AI Works
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {steps.map((step) => (

              <div
                key={step.number}
                className="p-8 rounded-2xl border border-white/10 bg-white/5"
              >

                <span className="text-5xl font-bold text-cyan-400/40">
                  {step.number}
                </span>

                <h3 className="text-2xl font-semibold mt-6">
                  {step.title}
                </h3>

                <p className="text-slate-400 mt-4 leading-relaxed">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Call To Action */}

      <section className="py-24 px-6">

        <div className="max-w-5xl mx-auto text-center rounded-3xl p-12 md:p-20 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-400/20">

          <h2 className="text-4xl md:text-5xl font-bold">

            Start Your Wellness Journey

          </h2>

          <p className="text-slate-400 mt-6">

            Take the first step towards better emotional
            awareness with MindPulse AI.

          </p>

          <Link
            to="/signup"
            className="inline-flex items-center gap-3 mt-8 bg-cyan-400 text-slate-950 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-300 transition"
          >

            Get Started

            <ArrowRight size={20} />

          </Link>

        </div>

      </section>

      <Footer />

    </div>
  );
}