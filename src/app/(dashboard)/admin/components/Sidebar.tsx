import { sideMenu } from '@/static/adminSidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Sidebar = ({ onLinkClick }: { onLinkClick?: () => void; }) => {
    const pathName = usePathname();
    return (
        <div className="md:rounded-tl-none w-full md:bg-first-500 h-full md:rounded-r-3xl flex lg:block flex-col justify-center items-center">
            <div className="p-2">
                <p className='text-2xl text-center my-3 font-bold text-amber-600 border-b rounded-b-xl pb-3'>L.M.S</p>
                {(sideMenu ?? []).map((menu) => (
                    <Link
                        prefetch={true}
                        key={menu.id}
                        href={menu.link}
                        onClick={onLinkClick}
                        className={`!p-3 md:py-3 md:px-2 capitalize flex gap-2 items-center mb-2.5 hover:bg-white hover:rounded-xl transition-all hover:text-third-500 peer group
                  ${menu.link === pathName
                                ? "bg-white rounded-xl transition-all text-third-500"
                                : "text-second-500"
                            }
                justify-start items-start`}
                    >
                        <span className="inline-block font-semibold">{menu.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;