/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Spinner from '../spinner/Spinner';
import { useLoginUserMutation } from '@/redux/api/userApi';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

interface FormValues {
    email: string,
    password: string
}

const Login = () => {
    const [loginUser] = useLoginUserMutation();
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
    const router = useRouter();

    const onSubmit = async (data: FormValues) => {
        try {
            setLoading(true);
            const res = await loginUser(data);
            console.log(res);
            if (res?.data?.statusCode === 200) {
                toast.success(res?.data?.message);
                if (res?.data?.data?.user?.role === 'ADMIN') {
                    router.push('/admin/add-course');
                }
                if (res?.data?.data?.user?.role === 'USER') {
                    router.push('/user/dashboard');
                };
                Cookies.set('accessToken', res?.data?.data?.accessToken);
                Cookies.set('refreshToken', res?.data?.data?.refreshToken);
                Cookies.set('role', res?.data?.data?.user?.role);
            }
        } catch (error: any) {
            console.error(error);
            toast.error(error?.data?.response.message || 'Login failed' as string);
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className='flex flex-col justify-center w-[40%] mx-auto h-screen'>
            <h1 className='text-4xl font-bold text-center mb-5'>Login</h1>
            <div className='border border-black rounded-xl w-full'>
                <div className='p-4 flex flex-col justify-center h-full w-full'>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div>
                            <input
                                type="text"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                        message: "Invalid email",
                                    },
                                })}
                                className={`w-full px-3 py-2 my-4 border-b ${errors.email ? "border-red-500" : "border-gray-300"
                                    } outline-none rounded-xl`}
                                placeholder="Enter email ..."
                            />
                            {errors.email && (
                                <span className="text-red-500 text-xs mt-1">
                                    {errors.email.message}
                                </span>
                            )}
                        </div>
                        <div>
                            <input
                                type="text"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: 6,

                                })}
                                className={`w-full px-3 py-2 my-4 border-b ${errors.password ? "border-red-500" : "border-gray-300"
                                    } outline-none rounded-xl`}
                                placeholder="Enter password ..."
                            />
                            {errors.password && (
                                <span className="text-red-500 text-xs mt-1">
                                    {errors.password.message}
                                </span>
                            )}
                        </div>
                        <div className='mt-8'>
                            <button
                                type="submit"
                                disabled={loading}
                                className={`bg-black text-white h-10 w-full rounded-[4px] font-medium hover:scale-105 transition-all duration-300 ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                                    }`}
                            >
                                {loading ? <Spinner className="h-3 w-3" /> : "Login"}
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;