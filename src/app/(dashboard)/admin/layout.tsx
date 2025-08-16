"use client";

import Header from "@/app/shared/header/Header";
import Sidebar from "./components/Sidebar";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    return (
        <>
            <div className=" bg-second-600 h-auto text-black grid grid-cols-12 font-outfit relative bg-white">
                <div
                    className={`h-full transition-all duration-500 ease-in-out overflow-auto col-span-2 md:col-span-3 lg:col-span-2 bg-slate-200 hidden md:block`}
                >
                    <Sidebar />
                </div>
                {/* Main content */}
                <div
                    className={`h-screen transition-all duration-500 ease-in-out col-span-12 md:col-span-9 lg:col-span-10`}
                >
                    <div className="h-full custom-scrollbar overflow-y-auto overflow-x-hidden py-2">
                        <div className="lg:px-4">
                            <Header />
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
