
import { ILecture } from "@/interface";
import baseApi from "./baseApi";


export const lectureApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createLecture: builder.mutation({
            query: (body) => ({
                url: "/lecture/create",
                method: "POST",
                body: body
            }),
            invalidatesTags: (result, error, { getCourseId }) => [
                { type: "Course", id: getCourseId },
            ],
        }),
        updateLecture: builder.mutation({
            query: ({ body, id }: { body: FormData, id: string }) => {
                return {
                    url: `/lecture/${id}`,
                    method: "PATCH",
                    body: body
                }
            },
            invalidatesTags: ["Lecture"]
        }),
        deleteLectureId: builder.mutation({
            query: (lectureId) => ({
                url: `/lecture/${lectureId}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: "Course", id: courseId },
            ],
        }),
    }),
});


export const { useCreateLectureMutation, useUpdateLectureMutation, useDeleteLectureIdMutation } = lectureApi;