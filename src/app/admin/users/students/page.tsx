"use client"
import Image from "next/image"
import {rubik,roboto} from "@/libs/font"
import { IoSearchSharp, IoFilter } from "react-icons/io5";
import { IoIosMenu,IoMdAdd } from "react-icons/io";
import { MdNavigateNext } from "react-icons/md";
import React, { useState } from "react";
import { fetchUsers } from "@/service/api";
import { useQuery } from '@tanstack/react-query';
import { useUser } from "@/hook/useUser";
import FormPopup from "@/components/FormPopupUser";
import { User } from "@/types/card";
import { useRouter } from "next/navigation";




export default function page() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);
    const [formType, setFormType] = useState<'tambah' | 'edit'>('edit');
    const router = useRouter();

    const { data, isLoading, error } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    });

    const initialUsers = React.useMemo(() => {
        if (!data) return [];
        const alldata = Array.isArray(data) ? data : (data as any).data || [];
        return alldata.filter((user:User) => user.role === 'student');
    }, [data]);

    const filter = useUser(initialUsers, 7);

    const handleEdit = (user: User) => {
        setFormType('edit');
        setSelectedUser(user); // Simpan data user yang diklik ke state
        setIsOpen(true);   // Buka popup
    };

    const handleTambah = () => {
        setFormType('tambah');
        setSelectedUser(undefined); // Kosongkan data agar form bersih
        setIsOpen(true);
    };

    const Back =() =>{
        router.push('/admin/users');
    };
    return(
        <div className="w-full h-full py-[30px] px-[20px] flex flex-col gap-[15px] text-[#1E3A5F]">
            <div className="flex w-full items-center gap-[20px]">
                <Image src="/icon/data.svg" alt="data logo" width={43} height={43} />
                <h2 className={` text-[32px] font-semibold ${rubik.className}`}>
                  Students
                </h2>
            </div>
            <div className='h-[40px] w-full flex items-center justify-between text-[20px]'>
                <div className="flex gap-2">
                    <div className='w-fit h-[40px] border-2 border-[#6FAED9] rounded-[10px] p-[5px] gap-2 flex text-[18px] items-center'>
                        <IoSearchSharp />
                        <input type="text" value={filter.searchQuery} onChange={(e) => filter.handleSearch(e.target.value)} className='outline-none placeholder:text-[#1E3A5F] bg-transparent' placeholder='Search...' />
                    </div>
                    <button onClick={() => handleTambah() } className="h-[40px] w-[40px] border-2 border-[#6FAED9] rounded-[10px] flex justify-center items-center cursor-pointer">
                        <span><IoMdAdd /></span>
                    </button>
                </div>
                    <div className='flex items-center gap-2'>
                        <div className="h-[40px] w-[40px] border-2 border-[#6FAED9] rounded-[10px] flex justify-center items-center">
                        <span>{filter.currentPage}</span>
                        </div>
                        <div className='flex gap-2'>
                            <div className="group">
                                <div className=" h-[40px] w-[40px] border-2 border-[#6FAED9] rounded-[10px] flex justify-center items-center cursor-pointer group-hover:bg-[#6FAED9]">
                                    <MdNavigateNext className='rotate-180 text-[25px] group-hover:text-white' onClick={filter.prevPage}/>
                                </div>
                            </div>
                            <div className="group">
                                <div className=" h-[40px] w-[40px] border-2 border-[#6FAED9] rounded-[10px] flex justify-center items-center cursor-pointer group-hover:bg-[#6FAED9]">
                                    <MdNavigateNext className='text-[25px] cursor-pointer group-hover:text-white' onClick={filter.nextPage}/>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
            <div className={`w-full h-[330px] border-2 border-[#6FAED9] rounded-[10px] p-[15px] ${roboto.className} font-medium`}>
                {/* head */}
                <div className="flex gap-[10px] w-full pb-2 px-2">
                    <div className="flex gap-[20px] w-full">
                        <p className="w-[25px]">No.</p>
                        <p className="w-full">Nama</p>
                    </div>
                    <p className="w-full">NIS</p>
                    <p className="w-full">Kelas</p>
                    <p className="text-center min-w-[40px]">Aksi</p>
                </div>
                {/* data */}
                {filter.paginatedData.map((user, index) => {
                    const itemKey = user.id || user.username || index;

                    return (
                        <div key={itemKey} className="flex gap-[10px] w-full border-t-2 border-[#4F7FE5] py-[10px] px-2">
                            <div className="flex gap-[20px] w-full">
                                <p className="w-[25px]">
                                    {(filter.currentPage - 1) * 5 + (index + 1)}
                                </p>
                                <p className="line-clamp-1 w-full">
                                    {user.username}
                                </p>
                            </div>

                            <p className="w-full">
                                {user.nis}
                            </p>

                            <p className="w-full">
                                {user.kelas}
                            </p>
                            <div className="flex justify-center gap-2 min-w-[40px] relative group">
                                <button onClick={() => handleEdit(user) } className="cursor-pointer">
                                    <IoIosMenu/>
                                </button>
                                <FormPopup
                                    isOpen={isOpen}
                                    onClose={() => setIsOpen(false)}
                                    initialData={selectedUser}
                                    type={formType}
                                    page="students"
                                />
                            </div>
                        </div>
                    );
                })}

                {isLoading && <p className="text-center py-10">Loading data...</p>}
                {!isLoading && filter.paginatedData.length === 0 && (
                    <p className="text-center py-10 text-gray-400">Tidak ada data siswa ditemukan.</p>
                )}
            </div>
            <button onClick={Back} className="flex  w-fit px-2 rounded rounded-md group hover:bg-[#6FAED9]/60 cursor-pointer">
                <MdNavigateNext className="rotate-180 text-[40px] group-hover:text-white"/>
                <p className={`${roboto.className} font-medium px-2 text-[18px] flex justify-center items-center group-hover:text-white`}>back</p>
            </button>
        </div>
    )
};
