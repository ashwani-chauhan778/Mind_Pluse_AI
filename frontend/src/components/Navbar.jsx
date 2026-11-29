import { BrainCircuit, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <BrainCircuit className="text-cyan-400" size={35} />

          <span className="text-2xl font-bold text-white">
            MindPulse<span className="text-cyan-400"> AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-slate-300">

          <a href="#home" className="hover:text-cyan-400">
            Home
          </a>

          <a href="#features" className="hover:text-cyan-400">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-cyan-400">
            How It Works
          </a>

          <Link to="/login" className="hover:text-cyan-400">
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-cyan-400 text-slate-950 px-5 py-3 rounded-xl font-semibold hover:bg-cyan-300 transition"
          >
            Get Started
          </Link>

        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 p-6 flex flex-col gap-5 text-white">

          <a href="#home" onClick={() => setIsOpen(false)}>
            Home
          </a>

          <a href="#features" onClick={() => setIsOpen(false)}>
            Features
          </a>

          <a href="#how-it-works" onClick={() => setIsOpen(false)}>
            How It Works
          </a>

          <Link to="/login" onClick={() => setIsOpen(false)}>
            Login
          </Link>

          <Link to="/signup" onClick={() => setIsOpen(false)}>
            Get Started
          </Link>

        </div>
      )}

    </nav>
  );
}