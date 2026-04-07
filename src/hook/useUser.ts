import { useState, useMemo } from 'react';
import { User } from '@/types/card'; // Pastikan path benar

export const useUser = (initialData: User[], itemsPerPage: number = 5) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  // 1. Filter data berdasarkan search query (Nama atau Email)
  const filteredData = useMemo(() => {
    // Tambahkan pengecekan initialData
        if (!Array.isArray(initialData)) return [];

        return initialData.filter((user) => {
            const search = searchQuery.toLowerCase();
            // Gunakan optional chaining (?.) dan default string "" agar tidak error
            const nameMatch = (user.username || "").toLowerCase().includes(search);
            const nisMatch = (user.nis || "").toString().includes(search);

            return nameMatch || nisMatch;
        });
  }, [initialData, searchQuery]);

  // 2. Hitung total halaman dari data yang sudah difilter
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // 3. Ambil data untuk halaman aktif
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset ke hal 1 tiap kali cari
  };

  return {
    searchQuery,
    handleSearch,
    currentPage,
    totalPages,
    paginatedData,
    totalCount: filteredData.length,
    setCurrentPage,
    nextPage: () => setCurrentPage(prev => Math.min(prev + 1, totalPages)),
    prevPage: () => setCurrentPage(prev => Math.max(prev - 1, 1)),
  };
};