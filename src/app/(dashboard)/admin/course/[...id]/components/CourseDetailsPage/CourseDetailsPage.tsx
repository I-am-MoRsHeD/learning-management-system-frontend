'use client';

import Modal from "@/app/shared/modal/Modal";
import Spinner from "@/app/shared/spinner/Spinner";
import { useGetSignleCourseQuery } from "@/redux/api/courseApi";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";
import AddModuleForm from "../moduleForm/AddModuleForm";
import { PlusCircle } from "lucide-react";
import ModuleList from "../moduleList/ModuleList";



const CourseDetailsPage = () => {
    const { id } = useParams();
    const { data, isLoading } = useGetSignleCourseQuery(id?.[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="p-3 md:p-5 max-w-6xl mx-auto space-y-8 relative">
            {isLoading ? <Spinner className='h-10 w-10' /> : (
                <div className='flex flex-col lg:flex-row w-full mt-5 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden'>
                    {data?.data?.thumbnail ? <Image src={data?.data?.thumbnail} alt="placeholder" width={700} height={700} /> : <Spinner className='h-10 w-10' />}
                    <div className='space-y-2 w-full px-3'>
                        <div className='flex flex-row justify-between items-center'>
                            <h1 className="text-2xl font-bold">{data?.data?.title}</h1>
                            <p className="text-md font-semibold">Price: {data?.data?.price}</p>
                        </div>
                        <p className="text-sm">{data?.data?.description}</p>
                    </div>
                </div>
            )}
            {/* module section */}
            <div className='flex flex-row justify-between items-center rounded-b border-b border-gray-300'>
                <h1>Module List</h1>
                <button onClick={() => setIsModalOpen(true)} className='flex flex-col items-center gap-1 cursor-pointer'><PlusCircle className='w-5 md:w-7 h-5 md:h-7' />Add Module </button>
            </div>
            <div>
                <ModuleList module={data?.data?.module} isLoading={isLoading} />
            </div>
            {isModalOpen && (
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                >
                    <AddModuleForm courseId={id?.[0] as string} setIsModalOpen={setIsModalOpen} />
                </Modal>
            )}
        </div>
    );
};

export default CourseDetailsPage;
