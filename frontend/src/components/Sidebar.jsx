import { NavLink, useNavigate } from "react-router-dom";

import {
    BrainCircuit,
    LayoutDashboard,
    ScanFace,
    MessageSquareText,
    Mic,
    HeartPulse,
    BookOpen,
    Bot,
    ChartNoAxesCombined,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
    X,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

const navigationGroups = [
    {
        title: "WORKSPACE",
        items: [
            {
                name: "Overview",
                path: "/dashboard",
                icon: LayoutDashboard,
                end: true,
            },
        ],
    },
    {
        title: "EMOTION ANALYSIS",
        items: [
            {
                name: "Face Analysis",
                path: "/dashboard/face",
                icon: ScanFace,
            },
            {
                name: "Text Analysis",
                path: "/dashboard/text",
                icon: MessageSquareText,
            },
            {
                name: "Voice Analysis",
                path: "/dashboard/voice",
                icon: Mic,
            },
        ],
    },
    {
        title: "MENTAL WELLNESS",
        items: [
            {
                name: "Mood Tracker",
                path: "/dashboard/mood",
                icon: HeartPulse,
            },
            {
                name: "Personal Journal",
                path: "/dashboard/journal",
                icon: BookOpen,
            },
            {
                name: "AI Wellness Assistant",
                path: "/dashboard/chatbot",
                icon: Bot,
            },
            {
                name: "Analytics",
                path: "/dashboard/analytics",
                icon: ChartNoAxesCombined,
            },
        ],
    },
];

const Sidebar = ({
    collapsed,
    setCollapsed,
    mobileOpen,
    setMobileOpen,
}) => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <>
            {/* Mobile Overlay */}

            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`fixed top-0 left-0 h-dvh z-50
                    bg-slate-900 border-r border-slate-800
                    flex flex-col transition-all duration-300
                    w-72
                    ${collapsed ? "lg:w-20" : "lg:w-72"}
                    ${mobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                    }`}
            >

                {/* Branding */}

                <div className="h-20 flex items-center
                    justify-between px-5 border-b border-slate-800">

                    <NavLink
                        to="/dashboard"
                        className="flex items-center gap-3"
                    >
                        <BrainCircuit
                            size={32}
                            className="text-cyan-400 shrink-0"
                        />

                        <span
                            className={`font-bold text-xl whitespace-nowrap
                                ${collapsed ? "lg:hidden" : ""}`}
                        >
                            MindPulse
                            <span className="text-cyan-400"> AI</span>
                        </span>

                    </NavLink>

                    <button
                        onClick={() => setMobileOpen(false)}
                        className="lg:hidden text-slate-400"
                        aria-label="Close navigation"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Navigation */}

                <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-7">

                    {navigationGroups.map((group) => (

                        <div key={group.title}>

                            <p className={`px-3 mb-3 text-xs
                                font-semibold tracking-wider text-slate-500
                                ${collapsed ? "lg:hidden" : ""}`}
                            >
                                {group.title}
                            </p>

                            <div className="space-y-1">

                                {group.items.map((item) => {

                                    const Icon = item.icon;

                                    return (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            end={item.end}
                                            title={item.name}
                                            aria-label={item.name}
                                            onClick={() => setMobileOpen(false)}
                                            className={({ isActive }) =>
                                                `flex items-center gap-3
                                                px-3 py-3 rounded-xl
                                                text-sm font-medium transition
                                                ${collapsed
                                                    ? "lg:justify-center"
                                                    : ""
                                                }
                                                ${isActive
                                                    ? "bg-cyan-500/10 text-cyan-400"
                                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                                }`
                                            }
                                        >

                                            <Icon size={21} className="shrink-0" />

                                            <span
                                                className={`whitespace-nowrap
                                                    ${collapsed ? "lg:hidden" : ""}`}
                                            >
                                                {item.name}
                                            </span>

                                        </NavLink>
                                    );
                                })}

                            </div>

                        </div>
                    ))}

                </nav>

                {/* Collapse Button */}

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    className="hidden lg:flex items-center justify-center
                        gap-3 p-3 mx-3 mb-3 rounded-xl
                        text-slate-400 hover:bg-slate-800"
                >
                    {collapsed ? (
                        <PanelLeftOpen size={22} />
                    ) : (
                        <>
                            <PanelLeftClose size={22} />
                            Collapse Sidebar
                        </>
                    )}
                </button>

                {/* User Profile */}

                <div className="border-t border-slate-800 p-4">

                    <div className={`flex items-center gap-3 mb-4
                        ${collapsed ? "lg:justify-center" : ""}`}>

                        <div className="w-10 h-10 rounded-full
                            bg-cyan-500/20 text-cyan-400
                            flex items-center justify-center
                            font-bold shrink-0">

                            {user?.name?.charAt(0)?.toUpperCase() || "U"}

                        </div>

                        <div className={`min-w-0
                            ${collapsed ? "lg:hidden" : ""}`}>

                            <p className="text-sm font-semibold truncate">
                                {user?.name}
                            </p>

                            <p className="text-xs text-slate-500 truncate">
                                {user?.email}
                            </p>

                        </div>

                    </div>

                    <button
                        onClick={handleLogout}
                        title="Logout"
                        aria-label="Logout"
                        className="w-full flex items-center
                            justify-center gap-3 p-3 rounded-xl
                            text-red-400 bg-red-500/10
                            hover:bg-red-500/20 transition"
                    >

                        <LogOut size={20} />

                        <span className={collapsed ? "lg:hidden" : ""}>
                            Logout
                        </span>

                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;