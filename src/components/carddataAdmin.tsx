"use client";
import React from 'react';
import Link from 'next/link';
import Status from './status';
import { usePathname } from 'next/navigation';
import { rubik } from '@/libs/font';
import useCarddata from '@/hook/useCarddata';
import { Aspirasi, Feedback } from '@/types/card';
import { useState } from "react";
import FormPopupAdmin from './FormPopupAdmin';

interface PropsCarddata{
  data : Aspirasi
  page: string
  feedback?: Feedback
}

const Carddata = ({data,page, feedback} : PropsCarddata) => {
  const {authorName,authorKelas,categoryName} = useCarddata(data)
  const [openPopup, setOpenPopup] = useState(false);


  return (
    <>
    <button onClick={() => setOpenPopup(true)} className={`${rubik.className} border-b-2 border-[#6FAED9] px-[12px] py-[9px] flex flex-col cursor-pointer transition-colors text-[#1E3A5F] hover:bg-gray-50`}>
      <div className="flex justify-between text-start">
        <span className="text-[18px] font-semibold line-clamp-1 text-[#1E3A5F]">
          {data.title}
        </span>

        {/* Status Circle */}
        <Status aspirasi={data} />
      </div>

      {/* Author Name */}
      <span className="font-medium text-[14px] text-start">{authorName}, {authorKelas} </span>

      {/* Deskripsi */}
      <span className="text-[14px] line-clamp-2 w-[250px] h-full text-start">
        {data.deskripsi}
      </span>

      <div className="flex gap-[10px] pt-1 items-center">
        {/* Tanggal*/}
        <span className="text-[12px] text-gray-400">
          {new Date(data.created_at).toLocaleDateString('id-ID')}
        </span>

        {/* Nama Kategori */}
        <div className="text-[12px] px-[10px] bg-[#C7D8FE] text-[#1D53D2] rounded-[10px] font-medium drop-shadow-md">
          {categoryName}
        </div>
      </div>

    </button>
    <FormPopupAdmin
        isOpen={openPopup}
        onClose={() => setOpenPopup(false)}
        data={data}
        feedback={data?.feedback?.[0]}
    />
    </>

  );
};

export default Carddata;