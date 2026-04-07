import { useState, useMemo } from 'react';
import { Category } from '@/types/card'; // Pastikan path benar

export const useCategory = (initialData: Category[], itemsPerPage: number = 5) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = useMemo(() => {

        if (!Array.isArray(initialData)) return [];

        return initialData.filter((category) => {
            const search = searchQuery.toLowerCase();
            const nameMatch = (category.nama_kategori || "").toLowerCase().includes(search);

            return nameMatch;
        });
  }, [initialData, searchQuery]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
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