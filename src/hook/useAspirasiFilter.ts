import { useState, useMemo } from 'react';
import { Aspirasi } from '@/types/card';

export const useAspirasiFilter = (initialData: Aspirasi[], itemsPerPage: number = 5) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return initialData.filter((item) => {

      const matchSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        item.deskripsi.toLowerCase().includes(searchQuery.toLowerCase().trim());

      const matchCategory = selectedCategory ? item.category_id === selectedCategory : true;

      const matchStatus = selectedStatus ? item.status === selectedStatus : true;

      const itemDate = new Date(item.created_at).getTime();
      const start = dateRange.start ? new Date(dateRange.start).getTime() : null;
      const end = dateRange.end ? new Date(dateRange.end).getTime() : null;

      let matchDate = true;
      if (start && end) {
        matchDate = itemDate >= start && itemDate <= end;
      } else if (start) {
        matchDate = itemDate >= start;
      } else if (end) {
        matchDate = itemDate <= end;
      }

      return matchSearch && matchCategory && matchStatus && matchDate;
    });
  }, [initialData, searchQuery, selectedCategory, selectedStatus, dateRange]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);


  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleCategory = (categoryId: number | null) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const handleStatus = (status: string | null) => {
    setSelectedStatus(status);
    setCurrentPage(1);
  };

  const handleDateChange = (type: 'start' | 'end', value: string) => {
    setDateRange(prev => ({ ...prev, [type]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedStatus(null);
    setDateRange({ start: "", end: "" });
    setCurrentPage(1);
  };

  return {
    searchQuery,
    selectedCategory,
    selectedStatus,
    dateRange,
    currentPage,
    totalPages,
    paginatedData,
    filteredCount: filteredData.length,
    handleSearch,
    handleCategory,
    handleStatus,
    handleDateChange,
    resetFilters,
    setCurrentPage,
    nextPage: () => setCurrentPage(prev => Math.min(prev + 1, totalPages)),
    prevPage: () => setCurrentPage(prev => Math.max(prev - 1, 1)),
  };
};