// src/hooks/useAspirasiData.ts
import { useQuery } from "@tanstack/react-query";
import { fetchAllAspirasi, fetchUsers, fetchFeedbacks, fetchCategories } from "@/service/api";

export function useAspirasiDetail(id: number,page: string) {
  const { data, data: aspirasiList = [] } = useQuery({
    queryKey: ["aspirasi"],
    queryFn: fetchAllAspirasi,
  });

  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const { data: feedbacks = [] } = useQuery({
    queryKey: ["feedback"],
    queryFn: fetchFeedbacks,
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const filteredList = aspirasiList.filter((a) => {
    if (page === "trash") {
        return a.deleted_at !== null; 
    }
    if (page === "draft") {
        return a.status === "Draft" && (a.deleted_at === null || a.deleted_at === undefined);
    }
    return a.status !== "Draft" && a.deleted_at === null;
});

  const aspirasi = aspirasiList?.find((item) => item.id === id);
  const draft = aspirasiList?.filter((item) => item.status === "Draft");
  const trash = aspirasiList?.filter((item) => item.deleted_at);
  const feedback = aspirasi?.feedback?.[0];
  const admin = feedback?.user?.username;
  const keterangan = feedback?.keterangan;
  const category = categories?.find((c) => c.id === aspirasi?.category_id);
  const totalAs = aspirasiList.filter((item) => !item.deleted_at && item.status !== 'Draft');
  const currentIndex = filteredList.findIndex(a => a.id === id) + 1;

  return {
    aspirasi,
    total: filteredList.length,
    currentIndex,
    totalD: draft?.length || 0,
    totalT: trash?.length || 0,
    totalA: totalAs.length || 0,
    authorName: aspirasi?.user?.username,
    authorKelas: aspirasi?.user?.kelas || "Anonim",
    categoryName: category?.nama_kategori || "Umum",
    feedback,
    admin,
    keterangan,
    isLoading: !aspirasi,
  };
}
