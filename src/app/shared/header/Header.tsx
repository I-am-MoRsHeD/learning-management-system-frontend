/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLogoutUserMutation } from '@/redux/api/userApi';
import { useRouter } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import Cookies from 'js-cookie';
import { Menu } from 'lucide-react';

const Header = ({ user, handleOpenSidebar }: { user: string; handleOpenSidebar?: () => void; }) => {
    const [logout] = useLogoutUserMutation();
    const router = useRouter();

    const handleLogout = () => {
        try {
            Swal.fire({
                title: "Are you sure you want to logout?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes"
            }).then(async (result) => {
                if (result.isConfirmed) {
                    const res = await logout() as any;
                    if (res.data.statusCode === 200) {
                        toast.success(res?.data?.message);
                        Cookies.remove('accessToken');
                        Cookies.remove('refreshToken');
                        Cookies.remove('role');
                        router.push('/');
                    }
                }
            });
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong!")
        }
    }

    return (
        <>
            <div className='border-b border-gray-300 rounded-xl'>
                <div className='max-w-6xl h-14 mx-auto flex flex-row justify-between items-center px-3 md:px-0'>
                    <div className='flex flex-row gap-3'>
                        <Menu className='md:hidden' onClick={handleOpenSidebar} />
                        <h1 className="text-xl font-semibold text-black">Welcome, {user}</h1>
                    </div>
                    <button onClick={handleLogout} className='bg-slate-300 text-black py-1.5 px-4 rounded hover:border border-gray-300 hover:text-white hover:bg-black cursor-pointer'>
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
};

export default Header;