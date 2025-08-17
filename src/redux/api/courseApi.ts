import baseApi from "./baseApi";


export const couseApi = baseApi.injectEndpoints({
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
            providesTags: ['Course']
        })
    }),
});


export const { useCreateCourseMutation, useGetCourseQuery, useGetSignleCourseQuery } = couseApi;