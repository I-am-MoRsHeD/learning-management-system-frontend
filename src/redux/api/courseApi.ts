import { ICourse } from "@/interface";
import baseApi from "./baseApi";


export const courseApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createCourse: builder.mutation({
            query: (body) => ({
                url: "/course/create",
                method: "POST",
                body: body
            }),
            invalidatesTags: ["Course"],
        }),
        getCourse: builder.query({
            query: () => '/course',
            providesTags: ['Course']
        }),
        getSignleCourse: builder.query({
            query: (id) => `/course/${id}`,
            providesTags: (result, error, id) => [{ type: "Course", id }],
        }),
        updateCourseById: builder.mutation({
            query: ({ body, id }: { body: FormData, id: string }) => {
                return {
                    url: `/course/${id}`,
                    method: "PATCH",
                    body: body
                }
            },
            invalidatesTags: ["Course"]
        }),
        deleteCourseId: builder.mutation({
            query: (id) => ({
                url: `/course/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Course"],
        }),
    }),
});


export const { useCreateCourseMutation, useGetCourseQuery, useGetSignleCourseQuery, useUpdateCourseByIdMutation, useDeleteCourseIdMutation } = courseApi;