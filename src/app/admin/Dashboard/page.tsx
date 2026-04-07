"use client";
import Image from "next/image"
import { rubik } from "@/libs/font"
import React,{useState} from 'react'
import { useAspirasiFilter } from '@/hook/useAspirasiFilter';
import { IoSearchSharp, IoFilter } from "react-icons/io5";
import { MdNavigateNext } from "react-icons/md";
import CarddataAdmin from '@/components/carddataAdmin';
import { useQuery } from '@tanstack/react-query';
import FilterPopup from '@/components/FilterPopup';
import { fetchAllAspirasi } from '@/service/api';
import { Aspirasi } from "@/types/card";
    interface DataListProps {
        type: "aspirasi" | "draft" | "trash";
    }
    const statusColorMap = {
        "Pending": "bg-[#FFDCAA]",
        "InProgress": "bg-[#C7D8FE]",
        "Completed": "bg-[#B9EEC6]",
        "Rejected": "bg-[#F8CBCA]",
    };
    const statusColorText = {
        "Pending": "text-[#D17A0E]",
        "InProgress": "text-[#1D53D2]",
        "Completed": "text-[#059129]",
        "Rejected": "text-[#AA1D19]",
    };

export default function page({type} : DataListProps) {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const { data , isLoading, error  } = useQuery({
        queryKey: ['aspirasi'],
        queryFn: fetchAllAspirasi,
      });

      console.log(data);
      console.log(error);

      const filteredByPage = React.useMemo(() => {
        if (!data) return [];

      return data.filter((a) => !a.deleted_at && a.status !== "Draft");
    }, [data, type]);

    const filter = useAspirasiFilter(filteredByPage);
    const isFiltering = filter.selectedStatus || filter.selectedCategory || filter.dateRange.start || filter.dateRange.end;

    const pending = data?.filter((e)=> e.status ==="Pending" && !e.deleted_at);
    const Completed = data?.filter((e)=> e.status ==="Completed" && !e.deleted_at);
    const InProgress = data?.filter((e)=> e.status ==="InProgress" && !e.deleted_at);
    const Rejected = data?.filter((e)=> e.status ==="Rejected" && !e.deleted_at);

    const P = pending?.length || 0;
    const C = Completed?.length || 0;
    const I = InProgress?.length || 0;
    const R = Rejected?.length || 0;

    return(
        <div className="w-full h-full py-[30px] px-[20px] flex flex-col gap-[15px] text-[#1E3A5F]">
            <div className="flex w-full items-center gap-[20px]">
                <Image src="/icon/data.svg" alt="data logo" width={43} height={43} />
                <h2 className={` text-[32px] font-semibold ${rubik.className}`}>Dashboard</h2>
            </div>

            <div className="w-full h-[110px] rounded-[10px] bg-[#4F7FE5] px-[20px] py-[10px]">
                <div className="grid grid-cols-4 gap-[20px] text-black h-full">
                    {/* pending */}
                    <div className=" bg-white h-full p-[10px] flex items-center gap-[15px] rounded-[10px]">

                        <div className={`rounded-full flex justify-center items-center p-[5px] h-[40px] w-[40px] gap-1 ${statusColorMap.Pending}`}>
                            <Image src={`/icon/pending.svg`} alt="pending" height={25}width={25}/>
                        </div>

                        <div className={`flex flex-col ${statusColorText.Pending} text-[20px] ${rubik.className}`}>
                            <span>Pending</span>
                            <span>{P}</span>
                        </div>
                    </div>

                    {/* InProgress */}
                    <div className=" bg-white h-full p-[10px] flex items-center gap-[15px] rounded-[10px]">

                        <div className={`rounded-full flex justify-center items-center p-[5px] h-[40px] w-[40px] gap-1 ${statusColorMap.InProgress}`}>
                            <Image src={`/icon/InProgress.svg`} alt="pending" height={25}width={25}/>
                        </div>

                        <div className={`flex flex-col ${statusColorText.InProgress} text-[20px] ${rubik.className}`}>
                            <span>InProgress</span>
                            <span>{I}</span>
                        </div>
                    </div>

                    {/* Completed */}
                    <div className=" bg-white h-full p-[10px] flex items-center gap-[15px] rounded-[10px]">

                        <div className={`rounded-full flex justify-center items-center p-[5px] h-[40px] w-[40px] gap-1 ${statusColorMap.Completed}`}>
                            <Image src={`/icon/Completed.svg`} alt="pending" height={25}width={25}/>
                        </div>

                        <div className={`flex flex-col ${statusColorText.Completed} text-[20px] ${rubik.className}`}>
                            <span>Completed</span>
                            <span>{C}</span>
                        </div>
                    </div>

                    {/* Completed */}
                    <div className=" bg-white h-full p-[10px] flex items-center gap-[15px] rounded-[10px]">

                        <div className={`rounded-full flex justify-center items-center p-[5px] h-[40px] w-[40px] gap-1 ${statusColorMap.Rejected}`}>
                            <Image src={`/icon/Rejected.svg`} alt="pending" height={25}width={25}/>
                        </div>

                        <div className={`flex flex-col ${statusColorText.Rejected} text-[20px] ${rubik.className}`}>
                            <span>Rejected</span>
                            <span>{R}</span>
                        </div>
                    </div>

                </div>
            </div>

            <div className="flex gap-[15px]">
                <div className='w-[370px] h-[40px] border-2 border-[#6FAED9] rounded-[10px] p-[5px] gap-2 flex text-[18px] items-center'>
                    <IoSearchSharp />
                    <input type="text" value={filter.searchQuery} onChange={(e) => filter.handleSearch(e.target.value)} className='outline-none placeholder:text-[#1E3A5F] bg-transparent' placeholder='Search...' />
                </div>

                <div className='h-[40px] w-full flex items-center justify-between text-[20px]'>
                    <div className="flex w-fit gap-[15px]">
                        <button
                        onClick={() => setIsPopupOpen(!isPopupOpen)}
                        className={`flex items-center gap-2 border-2 border-[#6FAED9] rounded-[10px] transition-all text-[18px] flex justify-center w-[40px] h-[40px] ${
                            isPopupOpen ? 'bg-[#6FAED9] text-white' : 'hover:bg-gray-100'
                        }`}
                        >
                        <IoFilter className='text-[20px]'/>
                        </button>

                        {isFiltering && (
                        <button onClick={filter.resetFilters} className="text-xs text-red-500 hover:underline">
                            Reset Filter
                        </button>
                        )}
                    </div>
                    <div className='absolute '>
                    <FilterPopup
                        isOpen={isPopupOpen}
                        setIsOpen={setIsPopupOpen}
                        handleStatus={filter.handleStatus}
                        handleCategory={filter.handleCategory}
                        handleDateChange={filter.handleDateChange}
                        resetFilters={filter.resetFilters}
                        dateRange={filter.dateRange}
                        selectedStatus={filter.selectedStatus}
                        selectedCategory={filter.selectedCategory}
                    />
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
            </div>

            <div className='overflow-y-auto pr-2 flex-1 grid grid-cols-4 grid-rows-2 gap-[15px] custom-scrollbar'>

                {isLoading && <p className="text-center text-sm absolute">Loading data...</p>}

                {error && <p className="text-center text-sm text-red-500">Gagal memuat data</p>}

                {filter.paginatedData.map((item) => (
                <CarddataAdmin key={item.id} data={item} page={type}/>
                ))}

                {!isLoading && data?.length === 0 && (
                <p className="text-center text-gray-400">Tidak ada aspirasi.</p>
                )}
            </div>
        </div>
    )
};
