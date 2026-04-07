"use client";
import { useState } from 'react';
import { FaArrowLeft } from "react-icons/fa";
import { IoIosArrowDown , IoMdSend} from "react-icons/io";
import Link from 'next/link';
import { FaPenAlt , FaTrash, FaUndoAlt  } from "react-icons/fa";
import {  rubik,roboto, manrope } from "@/libs/font"
import Status from '@/components/status';
import { Aspirasi } from '@/types/card';
import { deleteAspirasi, destroyAspirasi, forceAspirasi } from '@/service/api';
import { useQueryClient,useMutation } from "@tanstack/react-query";
import { toast,Toaster } from "sonner";
import  FormPopup  from '@/components/FormPopup';

interface DetailDataProps{
    currentId: number;
    total: number;
    aspirasi: Aspirasi;
    authorName: any;
    authorKelas: string;
    categoryName: string;
    feedback?: any;
    admin?: string;
    keterangan?: string;
    showNavigation?: boolean;
    page : string;
}

export default function DetailData({
    currentId,
    total,
    aspirasi,
    authorName,
    authorKelas,
    categoryName,
    feedback,
    admin,
    page,
    keterangan,
} : DetailDataProps) {
    const [isOpen, setIsOpen] = useState(false)
    const queryClient = useQueryClient();
    const [openPopup, setOpenPopup] = useState(false);
    if (!aspirasi) {
        return <div className="p-10 text-center text-gray-400">Data tidak ditemukan</div>;
    }

    const deleteMutation = useMutation({
        mutationFn: async () => {
            if (aspirasi?.id) {
            return deleteAspirasi(aspirasi.id, {});
            }
        },
        onSuccess: () => {
            toast.success("User berhasil dihapus!");
            queryClient.invalidateQueries({ queryKey: ["aspirasi"] });
        },
        onError: (error: any) => {
            toast.error("Gagal menghapus user");
        }
    });

    const destroyMutation = useMutation({
        mutationFn: async () => {
            if (aspirasi?.id) {
            return destroyAspirasi(aspirasi.id, {});
            }
        },
        onSuccess: () => {
            toast.success("User berhasil dihapus!");
            queryClient.invalidateQueries({ queryKey: ["aspirasi"] });
        },
        onError: (error: any) => {
            toast.error("Gagal menghapus user");
        }
    });

    const forceMutation = useMutation({
        mutationFn: async () => {
            if (aspirasi?.id) {
            return forceAspirasi(aspirasi.id, {});
            }
        },
        onSuccess: () => {
            toast.success("User berhasil dihapus!");
            queryClient.invalidateQueries({ queryKey: ["aspirasi"] });
        },
        onError: (error: any) => {
            toast.error("Gagal menghapus user");
        }
    });

    const deletehandle = async () => {
        if (window.confirm("Apakah kamu yakin ingin menghapus user ini?")) {
            if(page === 'pageTrash'){
                destroyMutation.mutate();
            }
            if(page === 'pageAspirasi'){
                deleteMutation.mutate();
            }
            if(page === 'pageDraft'){
                forceMutation.mutate();
            }
        }
    }
     return (
        <div className="w-full h-full text-[#1E3A5F] flex flex-col gap-[15px] ">
        <div className={`flex-none flex items-center justify-between w-full h-[43px] text-[18px] ${roboto.className} border-b border-[#6FAED9]`}>
            <Link href="/siswa/aspirasi">
            <FaArrowLeft />
            </Link>

            <div className="flex gap-1 font-medium">
                <span>{currentId}</span>
                <span className="">of</span>
                <span>{total}</span>
            </div>

            <div className="flex gap-[30px]">
                <button onClick={() => setOpenPopup(true)} className='cursor-pointer'>
                    {aspirasi?.status === "Pending" || aspirasi?.status === "Draft" ? <FaPenAlt /> : null  }
                </button>
                <FormPopup
                    isOpen={openPopup}
                    onClose={() => setOpenPopup(false)}
                    type="edit"
                    initialData={aspirasi}
                />

                <button onClick={ deletehandle  } className='cursor-pointer'>
                    {aspirasi?.status === "Pending" || aspirasi?.status === "Draft" ? <FaTrash /> : null }
                </button>
            </div>

        </div>

        <div className='overflow-y-auto pr-4 custom-scrollbar '>
            <div className='flex flex-col gap-[15px] pb-20'>
            {/* siswa */}
            <div className={`flex justify-between ${rubik.className}`}>
                <div className='flex flex-col'>
                <h1 className="text-[20px] font-medium">{authorName}, {authorKelas}</h1>
                <p className='font-light'>From : <span className='font-normal'>{authorName}</span> &gt; To <span className='font-normal'>Admin</span> </p>
                </div>
                <div className='flex flex-col gap-1'>
                <h1 className="text-[12px] font-reguler flex justify-end">{new Date(aspirasi.created_at).toLocaleDateString('id-ID')}</h1>
                <div className='flex gap-[10px] justify-end'>
                    {/* Nama Kategori */}
                    <div className="text-[12px] px-[10px] bg-[#C7D8FE] text-[#1D53D2] rounded-[10px] font-normal drop-shadow-md flex items-center">
                        {categoryName}
                    </div>
                    <Status aspirasi={aspirasi as Aspirasi} use='use' />
                </div>
                </div>
            </div>
            <div className='flex-col flex gap-[15px]'>
                <main className='gap-1 flex flex-col'>
                <h2 className={`${rubik.className} text-[20px] font-semibold`}>{aspirasi.title}</h2>
                <p className={`${manrope.className} text-[16px] font-medium`}>Location : {aspirasi.lokasi}</p>
                <p className={`${manrope.className} text-[16px] font-medium`}>{aspirasi.deskripsi}</p>
                </main>

                <div className={`${manrope.className}`}>
                <div className='flex flex-col gap-[15px]'>
                    {/* button */}
                    <div className='w-full'>
                    <button onClick={() => setIsOpen(!isOpen)} className='font-semibold text-[20px] flex items-center gap-2 cursor-pointer'>Foto
                        <IoIosArrowDown className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0" }`}/>
                    </button>
                    </div>
                    {/* acourding */}
                    <div className='overflow-hidden'>
                        {/* isi acourding */}
                        <div className={`flex flex-col gap-3 transition-all duration-300 ease-in-out  ${isOpen? "max-h-[500px]" : "max-h-0"} `}>
                        {aspirasi.foto && (
                            <img src={`http://127.0.0.1:8000/storage/${aspirasi.foto}`} alt={`Foto ${authorName}`} className="w-fit h-[200px] object-contain rounded-lg" />
                        )}
                        </div>
                    </div>
                </div>
                </div>
            </div>


            {feedback ?
            <div className='flex flex-col gap-[15px] border-t border-[#6FAED9] pt-[15px]'>
                <div className={`flex justify-between ${rubik.className}`}>
                    <div className='flex flex-col'>
                        <h1 className="text-[20px] font-medium">{feedback?.author}, Admin</h1>
                        <p className='font-light'>From : <span className='font-normal'>admin</span> &gt; To <span className='font-normal'>{authorName}</span> </p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className="text-[12px] font-reguler flex justify-end">{new Date(feedback?.created_at).toLocaleDateString('id-ID')}</h1>
                    </div>
                </div>
                <p className={`${manrope.className} text-[16px] font-medium`}>{keterangan}</p>
            </div>
            : <></>}

            </div>
        </div>

        </div>
    );
};
