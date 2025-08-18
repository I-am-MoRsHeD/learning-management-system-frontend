"use client";

import Header from "@/app/shared/header/Header";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    return (
        <>
            <div className=" bg-second-600 h-auto text-black w-full font-outfit relative bg-white">
                <div className="max-w-6xl h-14 mx-auto">
                    <Header user="User" />
                    {children}
                </div>
            </div>
        </>
    );
}
