import Modal from '@/app/shared/modal/Modal';
import Spinner from '@/app/shared/spinner/Spinner';
import { ILecture } from '@/interface';
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useDeleteLectureIdMutation } from '@/redux/api/lectureApi';
import EditLectureForm from '../lectureForm/EditLectureForm';

interface Props {
    lecture: ILecture[];
    isLoading: boolean;
    moduleId: string;
};

const LectureList = ({ lecture, isLoading, moduleId }: Props) => {
    const [deleteLecture] = useDeleteLectureIdMutation();
    const [selectedLecture, setSelectedLecture] = useState<ILecture | null>(null);
    const [editLectureModalOpen, setEditLectureModalOpen] = useState(false);

    const handleEditLecture = (lecture: ILecture) => {
        setEditLectureModalOpen(true);
        setSelectedLecture(lecture);
    };

    const handleDeleteLecture = (id: string) => {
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
                const res = await deleteLecture(id);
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
        <tr>
            <td colSpan={3} className="bg-gray-300 border-b border-gray-200">
                <div className="p-4 md:w-[90%] mx-auto">
                    <h3 className="text-lg font-semibold mb-2">Lectures:</h3>
                    <ul className="list-disc list-inside space-y-1">
                        {isLoading ? (
                            <Spinner className="w-6 h-6 mx-auto" />
                        ) : lecture?.length > 0 ? (
                            lecture.map((lec: ILecture, idx: number) => (
                                <li
                                    key={lec?._id}
                                    className="flex flex-row justify-between items-center"
                                >
                                    <p>{idx + 1}</p>
                                    <a
                                        href={lec?.videoURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline cursor-pointer"
                                    >
                                        {lec?.title}
                                    </a>
                                    <div className="flex flex-row gap-2">
                                        <button
                                            onClick={() => handleEditLecture(lec)}
                                            className="text-blue-600 hover:underline cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteLecture(lec?._id)}
                                            className="text-red-600 hover:underline cursor-pointer"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))
                        ) : (
                            <p className="text-gray-500">No lectures added yet.</p>
                        )}
                    </ul>
                </div>
            </td>
            <td>
                {editLectureModalOpen && selectedLecture && (
                    <Modal
                        isOpen={editLectureModalOpen}
                        onClose={() => setEditLectureModalOpen(false)}
                    >
                        <EditLectureForm
                            moduleId={moduleId}
                            lecture={selectedLecture}
                            setIsModalOpen={setEditLectureModalOpen}
                        />
                    </Modal>
                )}
            </td>
        </tr>
    );
};


export default LectureList;