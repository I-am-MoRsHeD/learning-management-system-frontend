import { IModule } from "@/interface";
import baseApi from "./baseApi";


export const moduleApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createModule: builder.mutation({
            query: (body) => ({
                url: "/module/create",
                method: "POST",
                body: body
            }),
            invalidatesTags: ["Module"],
        }),
        updateModule: builder.mutation({
            query: ({ body, id }: { body: Partial<IModule>, id: string }) => {
                return {
                    url: `/module/${id}`,
                    method: "PATCH",
                    body: body
                }
            },
            invalidatesTags: ["Module"]
        }),
        deleteModuleId: builder.mutation({
            query: (moduleId) => ({
                url: `/module/${moduleId}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: "Course", id: courseId },
            ],
        }),
    }),
});


export const { useCreateModuleMutation, useUpdateModuleMutation, useDeleteModuleIdMutation } = moduleApi;