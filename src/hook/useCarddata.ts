import React from 'react'
import { useQuery } from "@tanstack/react-query";
import { fetchUsers,fetchCategories, fetchAllAspirasi } from "@/service/api";
import { Aspirasi, User, Category } from '@/types/card';


export default function useCarddata(data : Aspirasi) {
    const authorName = data?.user?.username
    const authorKelas = data?.user?.kelas ;

    const categoryName = data?.category?.nama_kategori;

    return{
        authorName,
        authorKelas,
        categoryName,
    };
};
