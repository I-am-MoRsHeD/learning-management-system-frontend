'use client'
import Spinner from '@/app/shared/spinner/Spinner';
import { useGetSignleCourseQuery } from '@/redux/api/courseApi';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import React from 'react';
import Reviews from './Reviews';
import InstructorInfo from './InstructorInfo';
import Link from 'next/link';

const CourseDetails = () => {
    const { id } = useParams();
    const { data, isLoading } = useGetSignleCourseQuery(id?.[0]);
    const router = useRouter();

    const handleCardClick = (id?: string) => {
        if (id) router.push(`/user/course/${id}/module`);
    };

    return (
        <div className="p-3 md:p-5 max-w-6xl mx-auto space-y-8 relative">
            <Link
                href="/user/course"
                className='bg-blue-400 rounded-full px-3 py-2 text-white cursor-pointer'
            >
                Go Back
            </Link>
            {isLoading ? <Spinner className='h-10 w-10' /> : (
                <div className='flex flex-col lg:flex-row w-full mt-5 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden'>
                    {data?.data?.thumbnail ? <Image src={data?.data?.thumbnail} alt="placeholder" width={700} height={700} /> : <Spinner className='h-10 w-10' />}
                    <div className='flex flex-col w-full'>
                        <div className='space-y-2 w-full px-3 grow'>
                            <div className='flex flex-row justify-between items-center w-full'>
                                <h1 className="text-2xl font-bold">{data?.data?.title}</h1>
                                <p className="text-md font-semibold">Price: {data?.data?.price}</p>
                            </div>
                            <p className="text-sm">{data?.data?.description}</p>
                        </div>
                        <div className="p-4 space-y-3 flex flex-row justify-end">
                            <button
                                onClick={() => handleCardClick(data?.data?._id)}
                                className='bg-blue-400 rounded-full px-3 py-2 text-white cursor-pointer'>
                                Continue with course
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className='my-10 space-y-5'>
                <Reviews />
                <InstructorInfo />
            </div>
        </div>
    );
};

export default CourseDetails;