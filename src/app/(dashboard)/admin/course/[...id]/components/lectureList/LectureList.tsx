import Spinner from '@/app/shared/spinner/Spinner';
import { ILecture, IModule } from '@/interface';
import React from 'react';

interface Props {
    lecture: ILecture[];
    isLoading: boolean;
};

const LectureList = ({ lecture, isLoading }: Props) => {
    return (
        <tr>
            <td colSpan={3} className="bg-gray-300 border-b border-gray-200">
                <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">Lectures:</h3>
                    <ul className="list-disc list-inside space-y-1">
                        {isLoading ? <Spinner className="w-6 h-6 mx-auto" /> :

                            lecture?.length > 0 ? (
                                lecture?.map((lecture: ILecture) => (
                                    <li key={lecture?._id} className='flex flex-row justify-between items-center'>
                                        <a
                                            href={lecture?.videoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:underline"
                                        >
                                            {lecture?.title}
                                        </a>
                                        <div className='flex flex-row gap-2'>
                                            {/* <button onClick={() => handleEditLecture(lecture)} className="text-blue-600 hover:underline cursor-pointer">Edit</button>
                                            <button onClick={() => handleDeleteLecture(lecture?._id)} className="text-red-600 hover:underline cursor-pointer">Delete</button> */}
                                        </div>
                                    </li>
                                ))
                            ) : (
                                <p className="text-gray-500">No lectures added yet.</p>
                            )}
                    </ul>
                </div>
            </td>
        </tr>
    );
};

export default LectureList;