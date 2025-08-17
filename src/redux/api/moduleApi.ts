import baseApi from "./baseApi";


export const couseApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createModule: builder.mutation({
            query: (body) => ({
                url: "/module/create",
                method: "POST",
                body: body
            }),
            invalidatesTags: ["Module"],
        })
    }),
});


export const { useCreateModuleMutation } = couseApi;