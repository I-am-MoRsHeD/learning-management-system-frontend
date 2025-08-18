import React from 'react';
import CourseCard from './components/courseCard/CourseCard';

const page = () => {
    return (
        <div className='my-5'>
            <div className='flex flex-row justify-center items-center mb-8 border-b border-gray-400 pb-2 rounded-xl w-[60%] md:w-[25%] mx-auto'>
                <h2 className='text-2xl font-semibold'>Course List</h2>
            </div>
            <CourseCard />
        </div>
    );
};

export default page;