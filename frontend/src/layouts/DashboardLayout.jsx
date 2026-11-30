import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";

const DashboardLayout = () => {

    const [collapsed, setCollapsed] = useState(false);

    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />

            <div
                className={`min-h-screen transition-all duration-300
                    ${collapsed ? "lg:ml-20" : "lg:ml-72"}`}
            >

                <DashboardHeader
                    setMobileOpen={setMobileOpen}
                />

                <main className="p-4 sm:p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>
    );
};

export default DashboardLayout;