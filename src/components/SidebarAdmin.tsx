"use client"
import { useAspirasiDetail } from '@/hook/useAspirasi';
import Image from 'next/image';
import {  FaUser   } from "react-icons/fa";
import { MdLogout,MdHomeFilled, MdCategory } from "react-icons/md";
import { roboto } from '@/libs/font';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast,Toaster } from "sonner";
import { LogoutService } from '@/service/api';

const sidebarSiswa = () => {
  const pathname = usePathname();
  const [openPopup, setOpenPopup] = useState(false);
  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };
  const activeClass = "bg-[#808080]/25";

  const router = useRouter();

  const handleLogout = async () => {
    const loadingToast = toast.loading("Sedang keluar...");
    try {
        // Panggil backend dulu untuk hapus token di DB
        await LogoutService();

        // Baru hapus session di NextAuth
        await signOut({ redirect: false });

        toast.success("Berhasil keluar!", { id: loadingToast });
        router.push("/Login");
    } catch (error) {
        // Tetap logout di client meski backend gagal (opsional)
        await signOut({ redirect: false });
        toast.error("Gagal keluar!", { id: loadingToast });
    }
};

  return (
    <div className={`h-auto flex-none w-[240px] px-[20px] py-[30px] flex flex-col bg-[#1E3A5F] ${roboto.className} font-medium text-[18px] justify-between`}>
        <div className='flex flex-col gap-[15px]'>
            <Image src="/images/logo.svg" alt="logo2" width={150} height={50}/>
            <Toaster position="top-right" richColors />
              {/* a navigasi Aspirasi */}
              <Link href='/admin/Dashboard' className={`w-full h-[40px] rounded-[10px] flex p-[10px] gap-[10px] items-center justify-between hover:bg-[#808080]/25 transition ${
              isActive("/admin/Dashboard") ? activeClass : ""}`}>
                <div className='flex gap-[10px] items-center'>
                  <MdHomeFilled  />
                  <span className=''>Dashboard</span>
                </div>
              </Link>

              {/* a navigasi Draf */}
              <Link href='/admin/users' className={`w-full h-[40px] rounded-[10px] flex p-[10px] gap-[10px] items-center justify-between hover:bg-[#808080]/25 transition ${
              isActive("/admin/users") ? activeClass : ""
            }`}>
                <div className='flex gap-[10px] items-center'>
                  <FaUser/>
                  <span className=''>users</span>
                </div>
              </Link>

              {/* a Navigasi Trash */}
              <Link href='/admin/category' className={`w-full h-[40px] rounded-[10px] flex p-[10px] gap-[10px] items-center justify-between hover:bg-[#808080]/25 transition ${
              isActive("/admin/category") ? activeClass : ""
            }`}>
                <div className='flex gap-[10px] items-center'>
                  <MdCategory  />
                  <span className=''>Category</span>
                </div>
              </Link>
          </div>


        {/* a navigasi Aspirasi */}
        <button onClick={handleLogout} className={`w-full h-[40px] rounded-[10px] flex p-[10px] gap-[10px] items-center justify-between hover:bg-[#808080]/25 transition ${
              isActive("/siswa/logout") ? activeClass : ""
            }`}>
          <div className='flex gap-[10px] items-center'>
            <MdLogout  />
            <span className=''>Logout</span>
          </div>
        </button>
    </div>
  )
}

export default sidebarSiswa