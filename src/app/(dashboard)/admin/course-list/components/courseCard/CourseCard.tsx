'use client'
import Modal from '@/app/shared/modal/Modal';
import Spinner from '@/app/shared/spinner/Spinner';
import { useDeleteCourseIdMutation, useGetCourseQuery } from '@/redux/api/courseApi';
import { EllipsisVertical } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import EditCourseForm from '../editCourseForm/EditCourseForm';
import Swal from 'sweetalert2';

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
    const [deleteCourse] = useDeleteCourseIdMutation();
    const router = useRouter();
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [selectedCourse, setSelectedCourse] = useState({});
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleMenuClick = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setOpenMenuId(openMenuId === id ? null : id);
    };

    const handleEdit = (e: React.MouseEvent, course: Partial<ICourse>) => {
        e.stopPropagation();
        setIsEditModalOpen(true);
        setSelectedCourse(course);
        setOpenMenuId(null);
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setOpenMenuId(null);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const res = await deleteCourse(id);
                if (res?.data?.success) {
                    Swal.fire({
                        title: "Deleted!",
                        text: res?.data?.message,
                        icon: "success"
                    });
                }
            }
        });
    };

    const handleCardClick = (id?: string) => {
        if (id) router.push(`/admin/course/${id}`);
    };

    return (
        <div className="w-full">
            {isLoading ? (
                <div className="flex flex-col justify-center items-center h-screen">
                    <Spinner className="w-4 h-4" />
                </div>
            ) : data?.data?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:h-[640px] h-full px-2 md:px-0">
                    {(data?.data ?? []).map((course: Partial<ICourse>) => (
                        <div
                            key={course._id}
                            className="relative bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer"
                            onClick={() => handleCardClick(course?._id)}
                        >
                            {/* Course Image */}
                            <div className="relative w-full h-56">
                                <Image
                                    src={course?.thumbnail as string}
                                    alt="Course image"
                                    fill
                                    className="object-cover"
                                />
                                <div className='text-white absolute right-2 top-2'>
                                    <button className='cursor-pointer' onClick={(e) => handleMenuClick(e, course?._id as string)}>
                                        <EllipsisVertical />
                                    </button>
                                    {openMenuId === course?._id && (
                                        <div className="absolute right-0 mt-2 w-24 bg-gray-300 shadow-md rounded-md z-10">
                                            <button
                                                onClick={(e) => handleEdit(e, course)}
                                                className="block text-black w-full text-left px-3 py-1 hover:bg-gray-200"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={(e) => handleDelete(e, course?._id as string)}
                                                className="block w-full text-left px-3 py-1 hover:bg-gray-200 text-red-600"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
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
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col justify-center items-center h-screen">
                    No course found
                </div>
            )}
            {
                isEditModalOpen && (
                    <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>
                        <EditCourseForm course={selectedCourse as ICourse} setIsModalOpen={setIsEditModalOpen} />
                    </Modal>
                )
            }
        </div>
    );
};

export default CourseCard;
