'use client'
import Spinner from '@/app/shared/spinner/Spinner';
import { useGetCourseQuery } from '@/redux/api/courseApi';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

interface ICourse {
    _id: string;
    title: string;
    description: string;
    thumbnail: string;
    price: number;
}

const CourseCard = () => {
    const { data, isLoading } = useGetCourseQuery(undefined, {
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true,
        refetchOnReconnect: true,
    });
    const router = useRouter();

    const handleCardClick = (id?: string) => {
        if (id) router.push(`/user/course-details/${id}`);
    };

    return (
        <div className="w-full">
            {isLoading ? (
                <div className="flex flex-col justify-center items-center h-screen">
                    <Spinner className="w-4 h-4" />
                </div>
            ) : data?.data?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-2 md:px-0">
                    {(data?.data ?? []).map((course: Partial<ICourse>) => (
                        <div
                            key={course._id}
                            className="relative bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer"
                        >
                            {/* Course Image */}
                            <div className="relative w-full h-56">
                                <Image
                                    src={course?.thumbnail as string}
                                    alt="Course image"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Course Details */}
                            <div className="p-4 space-y-3">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-lg font-semibold">{course?.title}</h3>
                                    <p className="text-sm font-medium text-gray-600">
                                        Price: ${course?.price}
                                    </p>
                                </div>
                                <p className="text-gray-600 text-sm">
                                    {(course?.description as string)?.length > 100
                                        ? course?.description?.slice(0, 100) + '...'
                                        : course?.description}
                                </p>
                            </div>
                            <div className="p-4 space-y-3">
                                <button
                                    onClick={() => handleCardClick(course?._id)}
                                    className='bg-blue-400 rounded-full px-3 py-2 text-white cursor-pointer'>
                                    See details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col justify-center items-center h-screen">
                    No course found
                </div>
            )}
        </div>
    );
};

export default CourseCard;
