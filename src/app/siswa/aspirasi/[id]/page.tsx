"use client";
import { use } from 'react';
import { useAspirasiDetail } from '@/hook/useAspirasi';
import AspirasiDetailContent from '@/components/DetailDataAspirasi';
import { Aspirasi } from '@/types/card';

interface Props {
  params: Promise<{ id: string }>;
}

export default function DetailAspirasiPage({ params }: Props) {
  const resolvedParams = use(params);
  const currentId = Number(resolvedParams.id);
  
  const { 
    aspirasi, 
    authorName,
    authorKelas,
    categoryName, 
    feedback,
    admin,
    total,
    currentIndex,
    keterangan
  } = useAspirasiDetail(currentId, "aspirasi");

  if (!aspirasi) {
    return <div className="p-10 text-center text-gray-400">Data tidak ditemukan</div>;
  }
  console.log("ASPIRASI:", aspirasi);
console.log("FEEDBACK:", feedback);
console.log("ADMIN:", admin);
console.log("KETERANGAN:", keterangan);
  return (
    <AspirasiDetailContent
      currentId={currentIndex}
      total={total}
      aspirasi={aspirasi as Aspirasi}
      authorName={authorName}
      authorKelas={authorKelas}
      categoryName={categoryName}
      feedback={feedback}
      admin={admin}
      keterangan={keterangan}
      page="pageAspirasi"
    />
  );
}