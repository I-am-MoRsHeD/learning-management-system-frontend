import baseApi from "./baseApi";

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        loginUser: builder.mutation({
            query: (body) => ({
                url: "/user/login",
                method: "POST",
                body: body
            }),
            invalidatesTags: ["User"],
        }),
        logoutUser: builder.mutation<void, void>({
            query: () => ({
               url: "/user/logout",
                method: "POST" 
            }),
            invalidatesTags: ["User"],
        })
    }),
});

export const { useLoginUserMutation, useLogoutUserMutation } = userApi;
