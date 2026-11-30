import { Menu, CalendarDays } from "lucide-react";

import useAuth from "../hooks/useAuth";

const DashboardHeader = ({ setMobileOpen }) => {

    const { user } = useAuth();

    const currentDate = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <header className="sticky top-0 z-30 h-20
            bg-slate-950/90 backdrop-blur-xl
            border-b border-slate-800
            flex items-center justify-between px-4 sm:px-8">

            <div className="flex items-center gap-4">

                <button
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open navigation"
                    className="lg:hidden p-2 rounded-lg
                        hover:bg-slate-800 text-slate-300"
                >
                    <Menu size={24} />
                </button>

                <div>

                    <h2 className="text-lg font-semibold text-white">
                        Wellness Workspace
                    </h2>

                    <div className="hidden sm:flex items-center
                        gap-2 text-sm text-slate-500">

                        <CalendarDays size={14} />

                        {currentDate}

                    </div>

                </div>

            </div>

            <div className="flex items-center gap-3">

                <div className="hidden md:block text-right">

                    <p className="text-sm font-semibold text-white">
                        {user?.name}
                    </p>

                    <p className="text-xs text-slate-500">
                        Personal Workspace
                    </p>

                </div>

                <div className="w-11 h-11 rounded-full
                    bg-gradient-to-br from-cyan-500 to-indigo-600
                    flex items-center justify-center
                    text-white font-bold">

                    {user?.name?.charAt(0)?.toUpperCase() || "U"}

                </div>

            </div>

        </header>
    );
};

export default DashboardHeader;