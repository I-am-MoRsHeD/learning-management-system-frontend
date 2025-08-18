import Modal from '@/app/shared/modal/Modal';
import Spinner from '@/app/shared/spinner/Spinner';
import { ILecture, IModule } from '@/interface';
import { PlusCircle } from 'lucide-react';
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import LectureList from '../lectureList/LectureList';
import AddLectureForm from '../lectureForm/AddLectureForm';
import { useDeleteModuleIdMutation } from '@/redux/api/moduleApi';
import EditModuleForm from '../moduleForm/EditModuleForm';

interface Props {
    module: IModule[];
    isLoading: boolean;
};

const ModuleList = ({ module, isLoading }: Props) => {
    const [deleteModule] = useDeleteModuleIdMutation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [expandedRow, setExpandedRow] = useState<string | null>(null);
    const [selectedModule, setSelectedModule] = useState<IModule | null>(null);

    const handleExpandedRow = (id: string) => {
        setExpandedRow(expandedRow === id ? null : id);
    };
    const handleAddLecture = (module: IModule) => {
        setIsModalOpen(true);
        setSelectedModule(module);
    }
    const handleEditModule = (module: IModule) => {
        setEditModalOpen(true);
        setSelectedModule(module);
    };

    const handleDeleteModule = (id: string) => {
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
                const res = await deleteModule(id);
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

    return (
        <div className="overflow-x-auto mt-5">
            <table className="min-w-full border border-gray-300 text-sm text-left">
                <thead className="bg-gray-500">
                    <tr>
                        <th className="px-4 py-3 border-b border-gray-300">Module No.</th>
                        <th className="px-4 py-3 border-b border-gray-300 text-center">Module Title</th>
                        <th className="px-4 py-3 border-b border-gray-300 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {isLoading ? (
                        <tr>
                            <td colSpan={3} className="text-center py-4">
                                <Spinner className="w-6 h-6 mx-auto" />
                            </td>
                        </tr>
                    ) : module?.length > 0 ? (
                        module?.flatMap((module: IModule) => [
                            <tr
                                key={module._id}
                                className="border-b border-gray-200 transition cursor-pointer hover:bg-gray-400"
                                onClick={() => handleExpandedRow(module._id)}
                            >
                                <td className="px-4 py-2">{module.moduleNumber}</td>
                                <td className="px-4 py-2 text-center">{module.title}</td>
                                <td className="px-4 py-2 text-center">
                                    <span
                                        className="flex flex-row justify-center gap-3"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <button
                                            onClick={() => handleAddLecture(module)}
                                            className="flex items-center gap-1 text-green-600 cursor-pointer hover:underline"
                                        >
                                            <PlusCircle className="w-4 h-4" />
                                            <span className='hidden md:block'>Add Lecture</span>
                                        </button>
                                        <button onClick={() => handleDeleteModule(module?._id)} className="text-red-600 hover:underline cursor-pointer">Delete</button>
                                        <button onClick={() => handleEditModule(module)} className="text-blue-600 hover:underline cursor-pointer">Edit</button>
                                    </span>
                                </td>
                            </tr>,

                            expandedRow === module?._id && (
                                <LectureList key={module?.title} lecture={module?.lecture} moduleId={module?._id} isLoading={isLoading} />
                            )
                        ])
                    ) : (
                        <tr>
                            <td colSpan={3} className="text-center py-4 text-gray-500">
                                No modules found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Add Lecture modal */}
            {isModalOpen && (
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                    <AddLectureForm moduleId={selectedModule?._id as string} setIsModalOpen={setIsModalOpen} />
                </Modal>
            )}
            {editModalOpen && (
                <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)}>
                    <EditModuleForm courseId={selectedModule?.course as string} module={selectedModule as IModule} setIsModalOpen={setEditModalOpen} />
                </Modal>
            )}
        </div>
    );
};

export default ModuleList;
