"use client";

import Header from "@/app/shared/header/Header";
import Sidebar from "./components/Sidebar";
import { useState } from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const [openSidebar, setOpenSidebar] = useState(false);

    const handleSidebar = () => {
        setOpenSidebar((prev) => !prev);
    };

    const handleCloseSidebar = () => {
        setOpenSidebar(false);
    };

    return (
        <div className="bg-white h-auto text-black grid grid-cols-12 font-outfit relative">
            {/* Mobile sidebar (slides in/out) */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-slate-200 z-50 transform transition-transform duration-500 ease-in-out md:hidden 
                ${openSidebar ? "translate-x-0" : "-translate-x-full"}`}
            >
                <Sidebar onLinkClick={handleCloseSidebar} />
            </div>

            {/* Desktop sidebar (always visible) */}
            <div className="h-full overflow-auto col-span-2 md:col-span-3 lg:col-span-2 bg-slate-200 hidden md:block">
                <Sidebar />
            </div>

            {/* Main content */}
            <div className="h-screen transition-all duration-500 ease-in-out col-span-12 md:col-span-9 lg:col-span-10">
                <div className="h-full custom-scrollbar overflow-x-hidden py-2">
                    <div className="lg:px-4">
                        <Header handleOpenSidebar={handleSidebar} user="Admin" />
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
