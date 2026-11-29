import { BrainCircuit } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          <div className="flex items-center gap-3">

            <BrainCircuit
              className="text-cyan-400"
              size={30}
            />

            <span className="text-xl font-bold text-white">
              MindPulse AI
            </span>

          </div>

          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} MindPulse AI.
            All rights reserved.
          </p>

        </div>

        <p className="text-slate-500 text-sm text-center mt-6">
          MindPulse AI supports personal wellness and
          self-reflection. It does not provide medical
          diagnosis or replace professional mental health care.
        </p>

      </div>

    </footer>
  );
}