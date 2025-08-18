'use client';
import { ILecture, IModule } from '@/interface';
import { useGetSignleCourseQuery } from '@/redux/api/courseApi';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useState, useEffect } from 'react';

const getEmbedUrl = (url: string) => {
    if (!url) return "";
    if (url.includes("youtu.be")) {
        const videoId = url.split("youtu.be/")[1].split("?")[0];
        return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes("youtube.com/watch?v=")) {
        const videoId = url.split("watch?v=")[1].split("&")[0];
        return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
};

const Modules = () => {
    const { id } = useParams();
    const { data } = useGetSignleCourseQuery(id);

    const [expandedModule, setExpandedModule] = useState<string | null>(null);
    const [selectedLecture, setSelectedLecture] = useState<ILecture | null>(null);
    const [search, setSearch] = useState('');

    useEffect(() => {
        if (!search) return;

        const firstMatchModule = data?.data?.module?.find((m: IModule) =>
            m?.lecture?.some((l: ILecture) =>
                l.title.toLowerCase().includes(search.toLowerCase())
            )
        );

        if (firstMatchModule) {
            setExpandedModule(firstMatchModule._id);
        }
    }, [search, data]);

    const handleToggle = (moduleId: string) => {
        setExpandedModule((prev) => (prev === moduleId ? null : moduleId));
    };

    return (
        <div className="space-y-7 my-5 w-full">
            <Link
                href={`/user/course-details/${id}`}
                className='bg-blue-400 rounded-full px-3 py-1 md:py-2 text-white cursor-pointer mx-2 md:mx-0'
            >
                Go Back
            </Link>
            <div className="mt-10 mb-5 pb-2 border-b-[2px] w-full px-2 md:px-0">
                <h1 className="text-xl font-bold">{data?.data?.title}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 px-2 md:px-0">
                {/*video*/}
                <div className="w-full">
                    {selectedLecture?.videoURL ? (
                        <iframe
                            width="100%"
                            height="400"
                            src={getEmbedUrl(selectedLecture?.videoURL)}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="rounded-lg shadow-lg"
                        />
                    ) : (
                        <div className="flex items-center justify-center w-full h-[400px] bg-gray-200 rounded-lg">
                            <p className="text-gray-600">No video available</p>
                        </div>
                    )}
                </div>

                {/* Module + lectures list */}
                <div className="w-full bg-white rounded-lg shadow-md p-4">
                    <input
                        type="text"
                        placeholder="Search lessons..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"
                    />

                    {/* Modules */}
                    <div className="space-y-3">
                        {data?.data?.module?.length > 0 ? (
                            data?.data?.module?.map((module: IModule) => {
                                const filteredLectures = module?.lecture?.filter((l: ILecture) =>
                                    search.trim() === ""
                                        ? true
                                        : l.title.toLowerCase().includes(search.toLowerCase())
                                ) || [];

                                if (search && filteredLectures.length === 0) {
                                    return null;
                                }

                                return (
                                    <div
                                        key={module?._id}
                                        className="border rounded-lg overflow-hidden"
                                    >
                                        <button
                                            onClick={() => handleToggle(module?._id)}
                                            className="w-full flex justify-between items-center bg-gray-100 px-4 py-2 text-left"
                                        >
                                            <span className="font-semibold">
                                                {module?.moduleNumber} - {module?.title}
                                            </span>
                                            <span>{expandedModule === module?._id ? '−' : '+'}</span>
                                        </button>

                                        {/* Lectures list */}
                                        {expandedModule === module?._id && (
                                            <ul className="bg-gray-50 p-3 space-y-2">
                                                {filteredLectures.length > 0 ? (
                                                    filteredLectures.map((lec: ILecture, lecIdx: number) => (
                                                        <li
                                                            key={lec._id}
                                                            onClick={() => setSelectedLecture(lec)}
                                                            className="flex items-center justify-between px-2 py-1 border-b last:border-b-0 bg-gray-400 rounded-md text-white cursor-pointer"
                                                        >
                                                            <span>
                                                                {lecIdx + 1}. {lec.title}
                                                            </span>
                                                        </li>
                                                    ))
                                                ) : (
                                                    <p className="text-sm text-gray-500 px-2">
                                                        No lectures found
                                                    </p>
                                                )}
                                            </ul>
                                        )}
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-gray-500">No modules found</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modules;
