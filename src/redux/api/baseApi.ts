import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import Cookies from 'js-cookie';



const baseApi = createApi({
    reducerPath: 'School Assessment Test APIs',
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.NEXT_PUBLIC_API_URL}`,
        prepareHeaders: (headers) => {
            const token = Cookies.get('accessToken');

            if (token) {
                headers.set('Authorization', token);
            };

            return headers;
        }
    }),
    tagTypes: ['User', 'Course', 'Module', 'Lecture'],
    endpoints: (builder) => ({}),
});

export default baseApi;