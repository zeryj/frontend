"use client"; // Pastikan ada directive ini karena menggunakan hook
import React,{useState} from 'react'
import { roboto } from '@/libs/font'
import { useAspirasiFilter } from '@/hook/useAspirasiFilter';
import { IoSearchSharp, IoFilter } from "react-icons/io5";
import { MdNavigateNext } from "react-icons/md";
import Carddata from '@/components/carddata';
import { useQuery } from '@tanstack/react-query';
import FilterPopup from '@/components/FilterPopup';
import { fetchAllAspirasi } from '@/service/api';

interface DataListProps {
  type: "aspirasi" | "draft" | "trash";
}



const Page = ({type} : DataListProps) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { data , isLoading, error  } = useQuery({
    queryKey: ['aspirasi'],
    queryFn: fetchAllAspirasi,
  });

  console.log(data);
  console.log(error);

  const filteredByPage = React.useMemo(() => {
    if (!data) return [];

  if (type === "draft") {
    return data.filter((a) => a.status === "Draft");
  }

  if (type === "trash") {
    return data.filter((a) => a.deleted_at);
  }

  return data.filter((a) => !a.deleted_at && a.status !== "Draft");
}, [data, type]);

const filter = useAspirasiFilter(filteredByPage);
const isFiltering = filter.selectedStatus || filter.selectedCategory || filter.dateRange.start || filter.dateRange.end;

  return (

      <div className={`text-[#1E3A5F] px-[20px] py-[30px] w-full h-screen flex flex-col  ${roboto.className} gap-[15px]`}>
          <span className='font-medium text-[25px] h-[43px]'>Aspirasi</span>

          <div className='w-full h-[40px] border-2 border-[#6FAED9] rounded-[10px] p-[5px] gap-2 flex text-[18px] items-center'>
              <IoSearchSharp />
              <input type="text" value={filter.searchQuery} onChange={(e) => filter.handleSearch(e.target.value)} className='outline-none placeholder:text-[#1E3A5F] bg-transparent' placeholder='Search...' />
          </div>

          <div className='h-[40px] w-full flex items-center justify-between text-[20px]'>
            <button
              onClick={() => setIsPopupOpen(!isPopupOpen)}
              className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-all text-[18px] ${
                isPopupOpen ? 'bg-[#6FAED9] text-white' : 'hover:bg-gray-100'
              }`}
            >
              <IoFilter className='text-[20px]'/>
              <span className="text-sm font-medium">Filter</span>
            </button>

            {isFiltering && (
              <button onClick={filter.resetFilters} className="text-xs text-red-500 hover:underline">
                Reset Filter
              </button>
            )}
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
                  <span>{filter.currentPage} of {filter.totalPages || 1}</span>
                  <div className='flex'>
                      <MdNavigateNext className='rotate-180 text-[25px] cursor-pointer' onClick={filter.prevPage}/>
                      <MdNavigateNext className='text-[25px] cursor-pointer' onClick={filter.nextPage}/>
                  </div>
              </div>
          </div>

          <div className='overflow-y-auto pr-2 flex-1 flex flex-col gap-[15px] custom-scrollbar'>


            {isLoading && <p className="text-center text-sm">Loading data...</p>}

            {error && <p className="text-center text-sm text-red-500">Gagal memuat data</p>}

            {filter.paginatedData.map((item) => (
              <Carddata key={item.id} data={item} page={type}/>
            ))}

            {!isLoading && data?.length === 0 && (
              <p className="text-center text-gray-400">Tidak ada aspirasi.</p>
            )}
          </div>
      </div>

  )
}

export default Page;