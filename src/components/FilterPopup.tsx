"use client";
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '@/service/api';

interface FilterPopupProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  handleStatus: (status: string | null) => void;
  handleCategory: (id: number | null) => void;
  handleDateChange: (type: 'start' | 'end', value: string) => void;
  resetFilters: () => void;
  dateRange: { start: string; end: string };
  selectedStatus: string | null;
  selectedCategory: number | null;
}

export default function FilterPopup({
  isOpen, setIsOpen, handleStatus, handleCategory, handleDateChange, 
  resetFilters, dateRange, selectedStatus, selectedCategory
}: FilterPopupProps) {

  const { data, isLoading: isCatLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  if (!isOpen) return null;

  console.log("DATA CATEGORY:", data);
  return (
    <>
      {/* Overlay klik luar untuk nutup */}
      <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />

      {/* Box Popup */}
      <div className="absolute top-[45px] left-0 z-20 w-[300px] md:w-[400px] bg-white border border-[#6FAED9] shadow-2xl rounded-xl p-5 flex flex-col gap-4 animate-in fade-in zoom-in duration-200">
        <h3 className="text-sm font-bold text-[#1E3A5F] border-b pb-2">Filter Aspirasi</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-400">STATUS</label>
            <select
              className="text-sm border border-gray-200 rounded-lg p-2 bg-gray-50"
              value={selectedStatus || ""}
              onChange={(e) => handleStatus(e.target.value || null)}
            >

              <option value="">Semua Status</option>
              <option value="Pending">Pending</option>
              <option value="InProgress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-400">KATEGORI</label>
            <select
              className="text-sm border border-gray-200 rounded-lg p-2 bg-gray-50"
              value={selectedCategory || ""}
              onChange={(e) => handleCategory(e.target.value ? Number(e.target.value) : null)}
              disabled={isCatLoading}
            >
              <option value="">{isCatLoading ? "Loading..." : "Semua Kategori"}</option>

              {data?.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.nama_kategori}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-400">DARI</label>
            <input type="date" value={dateRange.start} onChange={(e) => handleDateChange('start', e.target.value)} className="text-sm border p-2 rounded-lg" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-400">SAMPAI</label>
            <input type="date" value={dateRange.end} onChange={(e) => handleDateChange('end', e.target.value)} className="text-sm border p-2 rounded-lg" />
          </div>
        </div>

        <button onClick={() => setIsOpen(false)} className="w-full bg-[#1E3A5F] text-white py-2 rounded-lg text-sm font-semibold">
          Terapkan
        </button>
      </div>
    </>
  );
}